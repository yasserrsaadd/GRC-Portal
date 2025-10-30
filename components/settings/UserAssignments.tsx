'use client';

import React from 'react';
import { FiCheckCircle, FiPlus, FiSearch, FiXCircle } from 'react-icons/fi';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAlertActions } from '@/context/alert-context';
import { cn } from '@/lib/utils/index';
import { useRolePermissionsStore } from '@/store/rolePermissionsStore';
import {
  type UserRecord,
  type UserStatus, 
  useUserAssignmentsStore
} from '@/store/userAssignmentsStore';

type ConfirmAction =
  | { type: 'toggle-status'; user: UserRecord; nextStatus: UserStatus }
  | { type: 'remove-user'; user: UserRecord }
  | {
      type: 'save-roles';
      user: UserRecord;
      added: string[];
      removed: string[];
      nextRoles: string[];
    }
  | {
      type: 'create-user';
      name: string;
      email: string;
    };

const getInitials = (name: string) => {
  const [first = '', second = ''] = name.split(' ');
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase();
};

export default function UserAssignments() {
  const roles = useRolePermissionsStore((state) => state.roles);
  const fetchAllRoles = useRolePermissionsStore((state) => state.fetchAll);
  const { addAlert } = useAlertActions();
  const users = useUserAssignmentsStore((state) => state.users);
  const addUserToStore = useUserAssignmentsStore((state) => state.addUser);
  const removeUserFromStore = useUserAssignmentsStore((state) => state.removeUser);
  const toggleUserStatus = useUserAssignmentsStore((state) => state.toggleStatus);
  const updateUserRoles = useUserAssignmentsStore((state) => state.updateRoles);
  const [selectedUserId, setSelectedUserId] = React.useState<string | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [pendingRoles, setPendingRoles] = React.useState<Set<string>>(new Set());
  const [confirmAction, setConfirmAction] = React.useState<ConfirmAction | null>(null);
  const [isAddUserOpen, setIsAddUserOpen] = React.useState(false);
  const [newUserName, setNewUserName] = React.useState('');
  const [newUserEmail, setNewUserEmail] = React.useState('');
  const [skipAddUserReset, setSkipAddUserReset] = React.useState(false);

  React.useEffect(() => {
    fetchAllRoles();
  }, [fetchAllRoles]);

  const selectedUser = React.useMemo(
    () => users.find((user) => user.id === selectedUserId) ?? null,
    [selectedUserId, users]
  );

  React.useEffect(() => {
    if (selectedUser) {
      setPendingRoles(new Set(selectedUser.roles));
    } else {
      setPendingRoles(new Set());
    }
  }, [selectedUser]);

  const roleLookup = React.useMemo(() => {
    const map = new Map<string, string>();
    roles.forEach((role) => map.set(role.id, role.name));
    return map;
  }, [roles]);

  const filteredUsers = React.useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return users;
    return users.filter(
      ({ name, email }) =>
        name.toLowerCase().includes(query) || email.toLowerCase().includes(query)
    );
  }, [searchTerm, users]);

  React.useEffect(() => {
    if (!selectedUserId) return;
    const stillVisible = filteredUsers.some((user) => user.id === selectedUserId);
    if (!stillVisible) {
      setSelectedUserId(null);
    }
  }, [filteredUsers, selectedUserId]);

  const handleRoleToggle = React.useCallback((roleId: string, checked: boolean) => {
    setPendingRoles((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(roleId);
      } else {
        next.delete(roleId);
      }
      return next;
    });
  }, []);

  const roleDiff = React.useMemo(() => {
    if (!selectedUser) {
      return { added: [] as string[], removed: [] as string[] };
    }
    const current = new Set(selectedUser.roles);
    const pending = pendingRoles;
    const added = Array.from(pending).filter((id) => !current.has(id));
    const removed = selectedUser.roles.filter((id) => !pending.has(id));
    return { added, removed };
  }, [pendingRoles, selectedUser]);

  const hasRoleChanges = roleDiff.added.length > 0 || roleDiff.removed.length > 0;

  const applyRoleAssignments = React.useCallback(
    (targetUser: UserRecord, rolesToAssign: string[]) => {
      updateUserRoles(targetUser.id, rolesToAssign);
      addAlert({
        type: 'success',
        title: 'Roles updated',
        description: `${targetUser.name} now has ${rolesToAssign.length} role${
          rolesToAssign.length === 1 ? '' : 's'
        } assigned.`,
      });
    },
    [addAlert, updateUserRoles]
  );

  const handleToggleStatus = React.useCallback(
    (userId: string) => {
      toggleUserStatus(userId);
    },
    [toggleUserStatus]
  );

  const handleRemoveUser = React.useCallback(
    (userId: string) => {
      removeUserFromStore(userId);
      if (selectedUserId === userId) {
        setSelectedUserId(null);
      }
    },
    [removeUserFromStore, selectedUserId]
  );

  const resetNewUserForm = React.useCallback(() => {
    setNewUserName('');
    setNewUserEmail('');
  }, []);

  const createUser = React.useCallback(
    ({ name, email }: { name: string; email: string }) => {
      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      if (!trimmedName || !trimmedEmail) return;

      const normalizedBase = trimmedName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        || `user-${Date.now()}`;

      const existingIds = new Set(users.map((user) => user.id));
      let candidateId = normalizedBase;
      let suffix = 1;
      while (existingIds.has(candidateId)) {
        candidateId = `${normalizedBase}-${suffix}`;
        suffix += 1;
      }

      const newUser: UserRecord = {
        id: candidateId,
        name: trimmedName,
        email: trimmedEmail,
        status: 'active',
        lastActive: 'Just now',
        roles: [],
      };

      if (
        users.some((user) => user.email.toLowerCase() === trimmedEmail.toLowerCase())
      ) {
        addAlert({
          type: 'error',
          title: 'Email already exists',
          description: `${trimmedEmail} is already in use.`,
        });
        return;
      }

      addUserToStore(newUser);
      setSelectedUserId(newUser.id);
      addAlert({
        type: 'success',
        title: 'User added',
        description: `${trimmedName} has been added to the directory.`,
      });
      setIsAddUserOpen(false);
      resetNewUserForm();
      setSkipAddUserReset(false);
    },
    [addAlert, addUserToStore, resetNewUserForm, users]
  );

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const trimmedNewUserName = newUserName.trim();
  const trimmedNewUserEmail = newUserEmail.trim();
  const isEmailValid = trimmedNewUserEmail ? emailPattern.test(trimmedNewUserEmail) : false;
  const emailAlreadyExists = trimmedNewUserEmail
    ? users.some((user) => user.email.toLowerCase() === trimmedNewUserEmail.toLowerCase())
    : false;

  const canSubmitNewUser =
    trimmedNewUserName.length > 0 && isEmailValid && !emailAlreadyExists;

  const executeConfirmAction = React.useCallback(() => {
    if (!confirmAction) return;

    switch (confirmAction.type) {
      case 'toggle-status': {
        handleToggleStatus(confirmAction.user.id);
        addAlert({
          type: 'success',
          title:
            confirmAction.nextStatus === 'active' ? 'User activated' : 'User deactivated',
          description: `${confirmAction.user.name} is now ${
            confirmAction.nextStatus === 'active' ? 'active' : 'inactive'
          }.`,
        });
        break;
      }
      case 'remove-user': {
        handleRemoveUser(confirmAction.user.id);
        addAlert({
          type: 'success',
          title: 'User removed',
          description: `${confirmAction.user.name} was removed from the directory.`,
        });
        break;
      }
      case 'save-roles': {
        applyRoleAssignments(confirmAction.user, confirmAction.nextRoles);
        break;
      }
      case 'create-user': {
        createUser({ name: confirmAction.name, email: confirmAction.email });
        break;
      }
      default:
        break;
    }

    setConfirmAction(null);
  }, [addAlert, applyRoleAssignments, confirmAction, createUser, handleRemoveUser, handleToggleStatus]);

  return (
    <>
  <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <section className="flex-1 rounded-2xl border border-border-muted bg-bg-1 p-6 shadow-sm">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-text">User Directory</h2>
            <p className="text-sm text-text-muted">Review membership and take action quickly.</p>
          </div>
          <Button className="shadow-sm" type="button" onClick={() => setIsAddUserOpen(true)}>
            <FiPlus />
            Add new user
          </Button>
        </header>

        <div className="relative mt-5 max-w-xl">
          <Input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search users..."
            className="pl-11"
          />
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-sm text-text-muted">
              <span>No users match your search.</span>
              <Button variant="outline" type="button" onClick={() => setSearchTerm('')}>
                Clear search
              </Button>
            </div>
          ) : (
            filteredUsers.map((user) => {
              const isSelected = user.id === selectedUserId;
              const statusLabel = user.status === 'active' ? 'Deactivate' : 'Activate';
              const statusActionClass =
                user.status === 'active'
                  ? 'text-danger hover:text-danger/80'
                  : 'text-success hover:text-success/80';
              return (
                <button
                  key={user.id}
                  type="button"
                  onClick={() =>
                    setSelectedUserId((current) => (current === user.id ? null : user.id))
                  }
                  className={cn(
                    'w-full rounded-2xl border border-border-muted bg-bg-1 p-4 text-left transition-all hover:border-primary/60 hover:shadow-sm',
                    isSelected && 'border-primary shadow-md'
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="size-12 border border-border-muted bg-bg-3 text-sm font-semibold text-primary">
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-base font-semibold text-text">{user.name}</span>
                        <span className="text-sm text-text-muted">{user.email}</span>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {user.roles.map((roleId) => (
                            <Badge key={roleId} variant="outline" className="border-primary/30 bg-primary/5 text-xs text-primary">
                              {roleLookup.get(roleId) ?? roleId}
                            </Badge>
                          ))}
                          {user.roles.length === 0 ? (
                            <Badge variant="outline" className="border-border-muted text-xs text-text-muted">
                              No roles
                            </Badge>
                          ) : null}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 text-xs text-text-muted">
                      <span className="font-medium">Last active</span>
                      <span>{user.lastActive}</span>
                      <div className="flex items-center gap-4 text-sm">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setConfirmAction({
                              type: 'toggle-status',
                              user,
                              nextStatus: user.status === 'active' ? 'inactive' : 'active',
                            });
                          }}
                          className={cn('font-semibold transition-colors', statusActionClass)}
                        >
                          {statusLabel}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setConfirmAction({ type: 'remove-user', user });
                          }}
                          className="font-semibold text-danger transition-colors hover:text-danger/80"
                        >
                          Remove user
                        </button>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>

      <aside
        aria-hidden={!selectedUser}
        className={cn(
          'w-full transition-all duration-300 ease-in-out lg:flex-shrink-0',
          selectedUser
            ? 'max-h-[1400px] overflow-visible opacity-100 translate-y-0 lg:max-h-full lg:flex-[0_0_24rem]'
            : 'max-h-0 overflow-hidden opacity-0 -translate-y-4 pointer-events-none lg:flex-[0_0_0]'
        )}
      >
        <div
          className={cn(
            'sticky top-24 flex flex-col gap-5 rounded-2xl border border-border-muted bg-bg-1 p-6 shadow-sm transition-all duration-300 ease-in-out',
            selectedUser ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          )}
        >
          <div>
            <h3 className="text-lg font-semibold text-text">Role Assignment</h3>
            <p className="text-sm text-text-muted">Review and adjust permissions for the selected teammate.</p>
          </div>

          {selectedUser ? (
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-12 border border-primary/40 bg-bg-1 text-sm font-semibold text-primary">
                  <AvatarFallback>{getInitials(selectedUser.name)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-text">{selectedUser.name}</span>
                  <span className="text-sm text-text-muted">{selectedUser.email}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border-muted bg-bg-2/60 p-4 text-sm text-text-muted">
              Select a user from the directory to manage their role assignments.
            </div>
          )}

          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-text">Assign Roles</span>
            <div className="flex flex-col gap-2">
              {roles.map((role) => {
                const checked = pendingRoles.has(role.id);
                const roleCount = users.filter((user) => user.roles.includes(role.id)).length;
                return (
                  <label key={role.id} className="flex items-start justify-between gap-4 rounded-lg border border-transparent p-2 transition-colors hover:border-border-muted">
                    <span className="flex items-center gap-3">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) =>
                          handleRoleToggle(role.id, value === true)
                        }
                        disabled={!selectedUser}
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-text">{role.name}</span>
                        <span className="text-xs text-text-muted">{role.description}</span>
                      </div>
                    </span>
                    <Badge variant="outline" className="border-border-muted text-xs text-text-muted">
                      {roleCount} user{roleCount === 1 ? '' : 's'}
                    </Badge>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border-muted bg-bg-2/60 p-4 text-sm text-text-muted">
            <div className="flex items-center gap-2 text-success">
              <FiCheckCircle />
              <span>Assigned roles grant capabilities immediately.</span>
            </div>
            <div className="flex items-center gap-2 text-danger">
              <FiXCircle />
              <span>Removing access revokes related permissions.</span>
            </div>
          </div>

          <Button
            type="button"
            className="w-full"
            onClick={() => {
              if (!selectedUser) return;
              setConfirmAction({
                type: 'save-roles',
                user: selectedUser,
                added: roleDiff.added,
                removed: roleDiff.removed,
                nextRoles: Array.from(pendingRoles),
              });
            }}
            disabled={!selectedUser || !hasRoleChanges}
          >
            Save Role Assignment
          </Button>
        </div>
      </aside>
      </div>

      <Dialog
        open={isAddUserOpen}
        onOpenChange={(open: boolean) => {
          setIsAddUserOpen(open);
          if (!open) {
            if (skipAddUserReset) {
              setSkipAddUserReset(false);
            } else {
              resetNewUserForm();
            }
          }
        }}
      >
        <DialogContent className="bg-bg-1 border border-border">
          <DialogHeader>
            <DialogTitle className="text-text">Add new user</DialogTitle>
            <DialogDescription className="text-text-muted">
              Provide the new teammate's details to add them to the directory.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="new-user-name" className="text-sm font-medium text-text">
                Full name
              </label>
              <Input
                id="new-user-name"
                value={newUserName}
                onChange={(event) => setNewUserName(event.target.value)}
                placeholder="Enter full name"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="new-user-email" className="text-sm font-medium text-text">
                Email address
              </label>
              <Input
                id="new-user-email"
                type="email"
                value={newUserEmail}
                onChange={(event) => setNewUserEmail(event.target.value)}
                placeholder="name@company.com"
              />
              {trimmedNewUserEmail && !isEmailValid ? (
                <p className="text-xs text-danger">Enter a valid email address.</p>
              ) : null}
              {trimmedNewUserEmail && emailAlreadyExists ? (
                <p className="text-xs text-danger">This email is already associated with another user.</p>
              ) : null}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsAddUserOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => {
                if (!canSubmitNewUser) return;
                setSkipAddUserReset(true);
                setConfirmAction({
                  type: 'create-user',
                  name: trimmedNewUserName,
                  email: trimmedNewUserEmail,
                });
                setIsAddUserOpen(false);
              }}
              disabled={!canSubmitNewUser}
            >
              Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(confirmAction)}
        onOpenChange={(open: boolean) => {
          if (!open) setConfirmAction(null);
        }}
      >
        {confirmAction ? (
          <DialogContent className="bg-bg-1 border border-border">
            {confirmAction.type === 'toggle-status' ? (
              <>
                <DialogHeader>
                  <DialogTitle className="text-text">
                    {confirmAction.nextStatus === 'active' ? 'Activate user' : 'Deactivate user'}
                  </DialogTitle>
                  <DialogDescription className="text-text-muted">
                    Confirm this update for {confirmAction.user.name}.
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm text-text-muted">
                  {confirmAction.nextStatus === 'active'
                    ? 'The user will regain access to all assigned roles.'
                    : 'The user will immediately lose access to the platform until reactivated.'}
                </p>
                <DialogFooter className="gap-2">
                  <Button type="button" variant="outline" onClick={() => setConfirmAction(null)}>
                    Cancel
                  </Button>
                  <Button type="button" onClick={executeConfirmAction}>
                    {confirmAction.nextStatus === 'active' ? 'Activate user' : 'Deactivate user'}
                  </Button>
                </DialogFooter>
              </>
            ) : null}

            {confirmAction.type === 'remove-user' ? (
              <>
                <DialogHeader>
                  <DialogTitle className="text-text">Remove user</DialogTitle>
                  <DialogDescription className="text-text-muted">
                    Are you sure you want to remove {confirmAction.user.name} from the directory?
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm text-text-muted">
                  This action cannot be undone. The user will need to be re-invited to regain access.
                </p>
                <DialogFooter className="gap-2">
                  <Button type="button" variant="outline" onClick={() => setConfirmAction(null)}>
                    Cancel
                  </Button>
                  <Button type="button" variant="destructive" onClick={executeConfirmAction}>
                    Remove user
                  </Button>
                </DialogFooter>
              </>
            ) : null}

            {confirmAction.type === 'save-roles' ? (
              <>
                <DialogHeader>
                  <DialogTitle className="text-text">Review role updates</DialogTitle>
                  <DialogDescription className="text-text-muted">
                    Confirm changes for {confirmAction.user.name} before saving.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold text-text">Roles to add</h4>
                    {confirmAction.added.length ? (
                      <ul className="mt-2 space-y-1">
                        {confirmAction.added.map((roleId) => (
                          <li
                            key={`add-${roleId}`}
                            className="font-medium text-success"
                          >
                            + {roleLookup.get(roleId) ?? roleId}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-text-muted">No new roles will be added.</p>
                    )}
                  </div>

                  <div>
                    <h4 className="font-semibold text-text">Roles to remove</h4>
                    {confirmAction.removed.length ? (
                      <ul className="mt-2 space-y-1">
                        {confirmAction.removed.map((roleId) => (
                          <li
                            key={`remove-${roleId}`}
                            className="font-medium text-danger"
                          >
                            - {roleLookup.get(roleId) ?? roleId}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-text-muted">No roles will be removed.</p>
                    )}
                  </div>
                </div>

                <DialogFooter className="gap-2">
                  <Button type="button" variant="outline" onClick={() => setConfirmAction(null)}>
                    Cancel
                  </Button>
                  <Button type="button" onClick={executeConfirmAction}>
                    Save changes
                  </Button>
                </DialogFooter>
              </>
            ) : null}

            {confirmAction.type === 'create-user' ? (
              <>
                <DialogHeader>
                  <DialogTitle className="text-text">Confirm new user</DialogTitle>
                  <DialogDescription className="text-text-muted">
                    Review the details before adding this teammate to the directory.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-3 text-sm text-text">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium uppercase text-text-muted">Name</span>
                    <span className="font-semibold">{confirmAction.name}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium uppercase text-text-muted">Email</span>
                    <span className="font-semibold">{confirmAction.email}</span>
                  </div>
                </div>

                <DialogFooter className="gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setConfirmAction(null);
                      setIsAddUserOpen(true);
                    }}
                  >
                    Back
                  </Button>
                  <Button type="button" onClick={executeConfirmAction}>
                    Add user
                  </Button>
                </DialogFooter>
              </>
            ) : null}
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
