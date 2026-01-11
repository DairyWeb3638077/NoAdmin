'use client';

import { useState } from 'react';
import { Users, Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

interface Role {
  id: string;
  name: string;
  color: string;
  position: number;
  permissions: string[];
}

export default function RoleVisualizerPage() {
  const [roles, setRoles] = useState<Role[]>([
    { id: '1', name: 'Admin', color: '#e74c3c', position: 3, permissions: ['manage_server', 'manage_roles', 'kick_members'] },
    { id: '2', name: 'Moderator', color: '#3498db', position: 2, permissions: ['manage_messages', 'kick_members'] },
    { id: '3', name: 'Member', color: '#95a5a6', position: 1, permissions: ['send_messages', 'view_channel'] },
    { id: '4', name: '@everyone', color: '#99aab5', position: 0, permissions: ['view_channel'] },
  ]);

  const [newRoleName, setNewRoleName] = useState('');
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const addRole = () => {
    if (!newRoleName.trim()) return;

    const newRole: Role = {
      id: Date.now().toString(),
      name: newRoleName,
      color: '#' + Math.floor(Math.random() * 16777215).toString(16),
      position: roles.length,
      permissions: ['send_messages', 'view_channel'],
    };

    setRoles([...roles, newRole]);
    setNewRoleName('');
  };

  const deleteRole = (id: string) => {
    setRoles(roles.filter((r) => r.id !== id));
  };

  const moveRole = (id: string, direction: 'up' | 'down') => {
    const index = roles.findIndex((r) => r.id === id);
    if (index === -1) return;

    const newRoles = [...roles];
    const targetIndex = direction === 'up' ? index + 1 : index - 1;

    if (targetIndex < 0 || targetIndex >= roles.length) return;

    [newRoles[index], newRoles[targetIndex]] = [newRoles[targetIndex], newRoles[index]];
    setRoles(newRoles);
  };

  const sortedRoles = [...roles].sort((a, b) => b.position - a.position);
  const selected = roles.find((r) => r.id === selectedRole);

  return (
    <div className="min-h-screen bg-gray-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Users className="w-16 h-16 text-indigo-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Role Permission Visualizer</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Visualize role hierarchies and permission inheritance. Understand how Discord roles work together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Role Hierarchy */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Role Hierarchy</h2>

              {/* Add Role */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addRole()}
                  placeholder="New role name..."
                  className="flex-1 bg-gray-950 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={addRole}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Role
                </button>
              </div>

              {/* Role List */}
              <div className="space-y-2">
                <div className="text-xs text-gray-500 mb-2 flex items-center gap-2">
                  <div className="flex-1">Higher roles have more authority</div>
                  <ChevronUp className="w-4 h-4" />
                </div>

                {sortedRoles.map((role, index) => (
                  <div
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedRole === role.id
                        ? 'border-indigo-500 bg-indigo-500/10'
                        : 'border-gray-700 bg-gray-950 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            moveRole(role.id, 'up');
                          }}
                          disabled={index === 0}
                          className="p-1 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <ChevronUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            moveRole(role.id, 'down');
                          }}
                          disabled={index === sortedRoles.length - 1}
                          className="p-1 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>

                      <div
                        className="w-4 h-4 rounded-full flex-shrink-0"
                        style={{ backgroundColor: role.color }}
                      />

                      <div className="flex-1">
                        <div className="font-semibold text-white">{role.name}</div>
                        <div className="text-xs text-gray-400">
                          Position {role.position} • {role.permissions.length} permissions
                        </div>
                      </div>

                      {role.name !== '@everyone' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteRole(role.id);
                          }}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                <div className="text-xs text-gray-500 mt-2 flex items-center gap-2">
                  <ChevronDown className="w-4 h-4" />
                  <div className="flex-1">Lower roles have less authority</div>
                </div>
              </div>

              <div className="mt-6 bg-blue-500/10 border border-blue-500 rounded-lg p-4">
                <p className="text-blue-400 text-sm">
                  <strong>How Role Hierarchy Works:</strong> Users with higher roles can manage users with lower roles. 
                  A role at position 3 can manage roles at positions 2, 1, and 0.
                </p>
              </div>
            </div>
          </div>

          {/* Role Details */}
          <div>
            {selected ? (
              <div className="bg-gray-900 rounded-lg border border-gray-800 p-6 sticky top-6">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: selected.color }}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-white">{selected.name}</h3>
                    <p className="text-sm text-gray-400">Position {selected.position}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Permissions</h4>
                  <div className="space-y-2">
                    {selected.permissions.map((perm) => (
                      <div key={perm} className="bg-gray-950 rounded px-3 py-2 text-sm text-gray-300">
                        {perm.replace(/_/g, ' ')}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Can Manage</h4>
                  <div className="space-y-2">
                    {sortedRoles
                      .filter((r) => r.position < selected.position)
                      .map((r) => (
                        <div key={r.id} className="flex items-center gap-2 text-sm text-gray-300">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: r.color }}
                          />
                          <span>{r.name}</span>
                        </div>
                      ))}
                    {sortedRoles.filter((r) => r.position < selected.position).length === 0 && (
                      <p className="text-sm text-gray-500 italic">No roles below this one</p>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-4 mt-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Managed By</h4>
                  <div className="space-y-2">
                    {sortedRoles
                      .filter((r) => r.position > selected.position)
                      .map((r) => (
                        <div key={r.id} className="flex items-center gap-2 text-sm text-gray-300">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: r.color }}
                          />
                          <span>{r.name}</span>
                        </div>
                      ))}
                    {sortedRoles.filter((r) => r.position > selected.position).length === 0 && (
                      <p className="text-sm text-gray-500 italic">Highest role - not managed by others</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
                <p className="text-gray-400 text-center">
                  Select a role to view details
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-gray-900 rounded-lg border border-gray-800 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Understanding Role Hierarchy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-indigo-400 mb-3">Key Concepts</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Roles are positioned from top (highest) to bottom (lowest)</li>
                <li>• Higher roles can manage members with lower roles</li>
                <li>• @everyone is always at the bottom</li>
                <li>• Users can have multiple roles simultaneously</li>
                <li>• Permissions are additive (having one role grants those permissions)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-400 mb-3">Important Notes</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Administrator permission bypasses role hierarchy</li>
                <li>• Channel overrides can deny permissions from roles</li>
                <li>• A user's highest role determines their color</li>
                <li>• Role position matters for moderation commands</li>
                <li>• Bots need a role higher than target users to moderate them</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
