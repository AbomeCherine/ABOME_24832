import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import type { Task, SharePermission } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface ShareModalProps {
  task: Task;
  onClose: () => void;
  onShare: (shares: SharePermission[]) => Promise<void>;
}

export const ShareModal: React.FC<ShareModalProps> = ({ task, onClose, onShare }) => {
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState<'view' | 'edit'>('view');
  const [shares, setShares] = useState<SharePermission[]>([]);
  const [error, setError] = useState('');
  useAuth();

  useEffect(() => {
    const existingShares = Object.entries(task.sharedWith || {}).map(([userId, perm]) => ({
      userId,
      email: 'Loading...',
      permission: perm
    }));
    setShares(existingShares);
  }, [task]);

  const addShare = async () => {
    setError('');
    
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('email', '==', email));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      setError('User not found');
      return;
    }

    const userDoc = querySnapshot.docs[0];
    const userId = userDoc.id;
    const userEmail = userDoc.data().email;

    if (shares.some(s => s.userId === userId)) {
      setError('Task already shared with this user');
      return;
    }

    setShares([...shares, { userId, email: userEmail, permission }]);
    setEmail('');
  };

  const removeShare = (userId: string) => {
    setShares(shares.filter(s => s.userId !== userId));
  };

  const handleSave = async () => {
    await onShare(shares);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        
        <h2>Share Task: {task.title}</h2>
        
        <div className="share-form">
          <input
            type="email"
            placeholder="User email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          
          <select 
            value={permission} 
            onChange={(e) => setPermission(e.target.value as 'view' | 'edit')}
          >
            <option value="view">Can view</option>
            <option value="edit">Can edit</option>
          </select>
          
          <button onClick={addShare}>Add</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="shares-list">
          <h3>Shared with:</h3>
          {shares.map(share => (
            <div key={share.userId} className="share-item">
              <span>{share.email}</span>
              <span className={`permission-badge permission-${share.permission}`}>
                {share.permission}
              </span>
              <button onClick={() => removeShare(share.userId)}>Remove</button>
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};