import React, { useEffect, useState } from 'react';
import { getAuditLog } from '../api';

const AuditLog = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getAuditLog().then(res => setLogs(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Audit Log (Triggers Demo)</h1>
      </div>
      <div className="glass-panel">
        <p style={{marginBottom: '1rem', color: 'var(--text-muted)'}}>
          Whenever a student is added or deleted, a database trigger automatically inserts a record into this audit log.
        </p>
        <div style={{overflowX: 'auto'}}>
          <table>
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Time</th>
                <th>Table</th>
                <th>Action</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.log_id}>
                  <td>{log.log_id}</td>
                  <td>{new Date(log.action_time).toLocaleString()}</td>
                  <td>{log.table_name}</td>
                  <td>
                    <span className={`badge ${log.action_type === 'INSERT' ? 'badge-success' : 'badge-danger'}`}>
                      {log.action_type}
                    </span>
                  </td>
                  <td>{log.description}</td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', color: 'var(--text-muted)'}}>No audit logs found. Try adding or deleting a student.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLog;
