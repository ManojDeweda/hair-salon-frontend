import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  useEffect(() => { api.get('/business/clients').then((r) => setClients(r.data.data.clients)); }, []);
  return (
    <div>
      <h1 className="text-3xl">Clients</h1>
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted text-xs uppercase">
            <tr><th className="py-2">Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c._id} className="border-t border-sand">
                <td className="py-2">{c.name}</td><td>{c.email}</td><td>{c.phone || '-'}</td>
                <td>{new Date(c.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
