import React from "react";
import type { Role, User } from "../data/mock";

const UserTable: React.FC<{
  users: User[];
  onRoleChange: (id: string, role: Role) => void;
}> = ({ users, onRoleChange }) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-600">Name</th>
            <th className="px-4 py-3 font-medium text-slate-600">Email</th>
            <th className="px-4 py-3 font-medium text-slate-600">Role</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-4 py-3 font-medium">{user.name}</td>
              <td className="px-4 py-3 text-slate-600">{user.email}</td>
              <td className="px-4 py-3">
                <select
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                  value={user.role}
                  onChange={(e) => onRoleChange(user.id, e.target.value as Role)}
                  aria-label={`Set role for ${user.name}`}
                >
                  <option value="admin">Administrator</option>
                  <option value="lead">Project Lead</option>
                  <option value="developer">Developer</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
