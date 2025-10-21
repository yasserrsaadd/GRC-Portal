'use client';

import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import Requests from '@/lib/api';
// import { companies as initial } from '@/lib/data/companies';
import { usePopupStore } from '@/lib/stores/popupStore';
import { useSuperAdminStore } from '@/lib/stores/superAdminStore';
import { CurrentUser, UserRole } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';

export default function CompanyTable() {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState<'All' | 'Active' | 'Disabled'>('All');
    const openPopup = usePopupStore((s) => s.openPopup);
    const { companies, getCompanies, loading } = useSuperAdminStore((s) => s);
    const closePopup = usePopupStore((s) => s.closePopup);
    const filteredCompanies = useMemo(() => {
        return companies.filter((c) => {
            const matchesQ = c.name.toLowerCase().includes(query.toLowerCase());
            const matchesS = status === 'All' ? true : c.status === status;
            return matchesQ && matchesS;
        });
    }, [companies, query, status]);

    useEffect(() => {
        getCompanies();
    }, [getCompanies]);

    // const openUsersTable = (companyId: string) => {
    //     OpenCompanyUsersModal(companyId);
    // };
    // const openCompanyComponentAccess = (companyId: string) => {
    //     OpenCompanyComponentAccess(companyId, openPopup, closePopup);
    // };

    const confirmEdit = (company: any) => {
        const id: string = openPopup(
            <div className="p-4">
                <h3 className="font-medium text-lg mb-4">Edit {company.name}</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text mb-1">Company Name</label>
                        <input
                            type="text"
                            defaultValue={company.name}
                            className="w-full px-3 py-2 border border-border rounded bg-bg-1 text-text"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text mb-1">Country</label>
                        <input
                            type="text"
                            defaultValue={company.country}
                            className="w-full px-3 py-2 border border-border rounded bg-bg-1 text-text"
                        />
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            className="px-3 py-1.5 text-sm rounded border border-border hover:bg-bg-4 text-text"
                            onClick={async () => await closePopup(id)}
                        >
                            Cancel
                        </button>
                        <button
                            className="px-3 py-1.5 text-sm rounded bg-primary text-white hover:bg-primary-hover"
                            onClick={async () => {
                                await Requests.Auth.updateCompany(company.id, { name: company.name, country: company.country });
                                await closePopup(id);
                            }}
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>, {
            size: "lg"
        }
        );
        return id;
    };

    const confirmDelete = (companyid: string) => {
        const company = companies.find((c) => c.id === companyid);
        if (!company) return;
        const id: string = openPopup(
            <div className="p-4">
                <h3 className="font-medium text-lg mb-2">Delete {company.name}?</h3>
                <p className="text-text-muted mb-4">
                    Are you sure you want to delete this company? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-2">
                    <button
                        className="px-3 py-1.5 text-sm rounded border border-border hover:bg-bg-4 text-text"
                        onClick={async () => await closePopup(id)}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-3 py-1.5 text-sm rounded bg-danger text-white hover:bg-danger-hover"
                        onClick={() => {
                            // Handle delete logic here
                            closePopup(id);
                        }}
                    >
                        Delete Company
                    </button>
                </div>
            </div>
        );
    };

    const confirmDisable = async (companyid: string) => {
        const company = companies.find((c) => c.id === companyid);
        if (!company) return;
        const id: string = openPopup(
            <div className="p-4">
                <h3 className="font-medium text-lg mb-2">Disable {company.name}?</h3>
                <p className="text-text-muted mb-4">
                    This action will prevent users from logging in to this company.
                </p>
                <div className="flex justify-end gap-2">
                    <button
                        className="px-3 py-1.5 text-sm rounded border border-border hover:bg-bg-4 text-text"
                        onClick={async () => await closePopup(id)}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-3 py-1.5 text-sm rounded bg-warning text-white hover:bg-warning-hover"
                        onClick={async () => {
                            // Handle disable logic here
                            await Requests.Auth.updateCompanyAccess(companyid, company.status === 'active' ? 'inactive' : 'active');
                            closePopup(id);
                            await getCompanies();
                        }}
                    >
                        Disable Company
                    </button>
                </div>
            </div>, {
            size: "lg"
        }
        );
    };



    return (
        <div className="bg-bg-1 border border-border rounded-md">
            <div className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <div className="text-base font-semibold text-text">Companies</div>
                <div className="flex gap-2">
                    <input
                        className="border border-border rounded-md px-3 py-1.5 text-sm w-56 bg-bg-1 text-text"
                        placeholder="Search companies"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <select
                        className="border border-border rounded-md px-3 py-1.5 text-sm bg-bg-1 text-text"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as any)}
                    >
                        <option>All</option>
                        <option>active</option>
                        <option>inactive</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-bg-3 text-text-muted">
                        <tr>
                            <th className="text-left px-4 py-2">Company</th>
                            <th className="text-left px-4 py-2">Email</th>
                            <th className="text-left px-4 py-2">Country</th>
                            <th className="text-left px-4 py-2">Users</th>
                            <th className="text-left px-4 py-2">Component Access</th>
                            <th className="text-left px-4 py-2">Status</th>
                            <th className="text-right px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody className='text-text-muted'>
                        {loading ? <div>Loading...</div> : <AnimatePresence initial={false}>
                            {filteredCompanies.map((c) => {
                                return (
                                    <motion.tr
                                        key={c.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.15 }}
                                        className="border-t"
                                    >
                                        <td className="px-4 py-3 font-medium">{c.name}</td>
                                        <td className="px-4 py-3">
                                            <div className="">{c.email}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="">{c.country}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Button
                                                onClick={() => openCompanyUsersModal(c.id, openPopup, closePopup)}
                                                className=""
                                            >
                                                View Users
                                            </Button>
                                        </td>
                                        <td className="px-4 py-3">
                                            <Button
                                                onClick={() => openCompanyComponentAccess(c.id, openPopup, closePopup)}
                                                className=""
                                            >
                                                View Component Access
                                            </Button>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="inline-flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    className="px-2 py-1  text-blue-600 "
                                                    onClick={() => confirmEdit(c)}
                                                    title="Edit"
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    className="px-2 py-1  "
                                                    onClick={() => confirmDelete(c.id)}
                                                    title="Delete"
                                                >
                                                    Delete
                                                </Button>
                                                <Button
                                                    variant={c.status === 'active' ? 'destructive' : 'default'}
                                                    className={`px-2 py-1 `}
                                                    onClick={() => confirmDisable(c.id)}
                                                    title="Disable"
                                                >
                                                    {c.status === 'active' ? 'Disable' : 'Enable'}
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </AnimatePresence>
                        }
                    </tbody>
                </table>
            </div>

            {filteredCompanies.length === 0 && (
                <div className="p-6 text-center text-text-muted">No companies match your filters.</div>
            )}
        </div>
    );
}

const openCompanyComponentAccess = (companyId: string, openPopup : any, closePopup:any) => {

    const ComponentAccessContent = () => {
        const [components, setComponents] = useState<any[]>([]);
        const [loading, setLoading] = useState(true);
        const [isSaving, setIsSaving] = useState(false);
        const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());

        useEffect(() => {
            setLoading(true);
            const fetchComponents = async () => {
                const response = await Requests.Auth.getACompanyTree(companyId);
                if (response.success) {
                    setComponents(response.data.components);
                    // Auto-expand all parent nodes
                    const allParentIds = new Set<number>();
                    const collectParentIds = (comps: any[]) => {
                        comps.forEach((comp: any) => {
                            if (comp.children && comp.children.length > 0) {
                                allParentIds.add(comp.id);
                                collectParentIds(comp.children);
                            }
                        });
                    };
                    collectParentIds(response.data.components);
                    setExpandedNodes(allParentIds);
                }
                setLoading(false);
            };
            fetchComponents();
        }, []);

        const toggleExpand = (componentId: number) => {
            setExpandedNodes(prev => {
                const newSet = new Set(prev);
                if (newSet.has(componentId)) {
                    newSet.delete(componentId);
                } else {
                    newSet.add(componentId);
                }
                return newSet;
            });
        };

        const updateComponentAccess = (componentId: number, hasAccess: boolean, componentsList: any[]): any[] => {
            return componentsList.map(comp => {
                if (comp.id === componentId) {
                    // Update the component and all its children
                    const updateChildren = (component: any): any => {
                        return {
                            ...component,
                            has_access: hasAccess,
                            children: component.children.map(updateChildren)
                        };
                    };
                    return updateChildren({ ...comp, has_access: hasAccess });
                } else if (comp.children && comp.children.length > 0) {
                    // Recursively update children
                    const updatedChildren = updateComponentAccess(componentId, hasAccess, comp.children);
                    // Check if all children are disabled, if so disable parent
                    const allChildrenDisabled = updatedChildren.every((child: any) => !child.has_access);
                    return {
                        ...comp,
                        children: updatedChildren,
                        has_access: allChildrenDisabled ? false : comp.has_access
                    };
                }
                return comp;
            });
        };

        const handleToggleAccess = (componentId: number, currentAccess: boolean) => {
            const newComponents = updateComponentAccess(componentId, !currentAccess, components);
            setComponents(newComponents);
        };

        const handleSaveChanges = async () => {
            setIsSaving(true);
            try {
                // Flatten the component tree to send to API
                const flattenComponents = (comps: any[]): any[] => {
                    let result: any[] = [];
                    comps.forEach(comp => {
                        if(comp.has_access){
                            result.push(comp.id);
                        }
                        if (comp.children && comp.children.length > 0) {
                            result = result.concat(flattenComponents(comp.children));
                        }
                    });
                    return result;
                };

                const accessData = flattenComponents(components);
                const response = await Requests.Auth.updateCompanyComponentAccess(companyId, accessData);
                
                if (response.success) {
                    console.log('Component access updated successfully');
                    // You might want to add a toast notification here
                } else {
                    console.error('Failed to update component access:', response.error);
                }
            } catch (error) {
                console.error('Error updating component access:', error);
            } finally {
                setIsSaving(false);
            }
        };

        const ComponentNode = ({ component, level = 0 }: { component: any, level?: number }) => {
            const hasChildren = component.children && component.children.length > 0;
            const isExpanded = expandedNodes.has(component.id);
            const indentSize = level * 24;

            return (
                <div className="w-full">
                    <div 
                        className={cn(
                            "flex items-center py-2 px-3 hover:bg-bg-2 rounded-md transition-colors",
                            !component.has_access && "opacity-60"
                        )}
                        style={{ paddingLeft: `${indentSize + 12}px` }}
                    >
                        {/* Expand/Collapse Button */}
                        {hasChildren ? (
                            <button
                                onClick={() => toggleExpand(component.id)}
                                className="mr-2 p-1 hover:bg-bg-3 rounded transition-colors"
                            >
                                <svg
                                    className={cn(
                                        "w-4 h-4 transition-transform",
                                        isExpanded && "rotate-90"
                                    )}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </button>
                        ) : (
                            <div className="w-6 mr-2" /> // Spacer for alignment
                        )}

                        {/* Checkbox */}
                        <label className="flex items-center cursor-pointer flex-1 group">
                            <input
                                type="checkbox"
                                checked={component.has_access}
                                onChange={() => handleToggleAccess(component.id, component.has_access)}
                                className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-0 cursor-pointer"
                            />
                            
                            {/* Component Info */}
                            <div className="ml-3 flex-1">
                                <div className="flex items-center gap-2">
                                    <span className={cn(
                                        "font-medium text-sm",
                                        component.has_access ? "text-text" : "text-text-muted line-through"
                                    )}>
                                        {component.name}
                                    </span>
                                    {component.key && (
                                        <span className="text-xs text-text-muted bg-bg-3 px-2 py-0.5 rounded">
                                            {component.key}
                                        </span>
                                    )}
                                </div>
                                {component.description && (
                                    <p className={cn(
                                        "text-xs mt-0.5",
                                        component.has_access ? "text-text-muted" : "text-text-muted/60"
                                    )}>
                                        {component.description}
                                    </p>
                                )}
                            </div>

                            {/* Status Badge */}
                            <span className={cn(
                                "text-xs px-2 py-1 rounded ml-2",
                                component.has_access 
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-gray-100 text-gray-600"
                            )}>
                                {component.has_access ? "Enabled" : "Disabled"}
                            </span>
                        </label>
                    </div>

                    {/* Render Children */}
                    {hasChildren && isExpanded && (
                        <div className="mt-1">
                            {component.children.map((child: any) => (
                                <ComponentNode 
                                    key={child.id} 
                                    component={child} 
                                    level={level + 1}
                                />
                            ))}
                        </div>
                    )}
                </div>
            );
        };

        if (loading) {
            return (
                <div className="flex justify-center items-center py-12">
                    <div className="text-text-muted">Loading component access...</div>
                </div>
            );
        }

        return (
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-text">Component Access Management</h3>
                        <p className="text-sm text-text-muted mt-1">
                            Configure which components this company can access. Disabling a parent will disable all children.
                        </p>
                    </div>
                    <Button 
                        onClick={handleSaveChanges}
                        disabled={isSaving}
                        className="min-w-[120px]"
                    >
                        {isSaving ? (
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Saving...
                            </div>
                        ) : (
                            'Save Changes'
                        )}
                    </Button>
                </div>

                {components.length === 0 ? (
                    <div className="text-center py-8 text-text-muted">
                        No components available for this company
                    </div>
                ) : (
                    <div className="border border-border rounded-lg bg-bg-1 overflow-hidden">
                        <div className="max-h-[600px] overflow-y-auto p-4">
                            {components.map((component: any) => (
                                <ComponentNode key={component.id} component={component} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Legend */}
                <div className="mt-4 p-4 bg-bg-2 rounded-lg border border-border">
                    <h4 className="text-sm font-semibold text-text mb-2">Legend:</h4>
                    <ul className="text-xs text-text-muted space-y-1">
                        <li>• Unchecking a parent component will disable all its children</li>
                        <li>• If all children are disabled, the parent will be automatically disabled</li>
                        <li>• Disabled components are shown with reduced opacity and strikethrough text</li>
                        <li>• Click the arrow to expand/collapse nested components</li>
                    </ul>
                </div>
            </div>
        );
    };

    openPopup(<ComponentAccessContent />, {
        title: 'Component Access',
        size: 'xl',
    });
};

const openCompanyUsersModal =  (companyId: string,openPopup : any, closePopup:any) => {
    const UsersTableContent = () => {
        const [users, setUsers] = useState<CurrentUser[]>([]);
        const [loading, setLoading] = useState(true);
        const [fetchNewUsersLoading, setFetchNewUsersLoading] = useState(false);
        const [page, setPage] = useState(1);
        const [limit, setLimit] = useState(10);
        const [totalPages, setTotalPages] = useState(1);
        const [changeUserStatusLoading, setChangeUserStatusLoading] = useState<string[]>([]);
        const [errors, setErrors] = useState<{[key: string]: string}>({});

        const fetchUsers = useCallback(async () => {
            try {
                if (users.length === 0) {
                    setLoading(true);
                } else {
                    setFetchNewUsersLoading(true);
                }
                const response = await Requests.Auth.getOrginationUsers(companyId, page, limit);
                console.log(response);
                // Handle different possible response structures
                if (response.success && response.data) {
                    if (Array.isArray(response.data)) {
                        setUsers(response.data);
                        setTotalPages(1);
                    } else {
                        setUsers(response.data.users || response.data.data || []);
                        setTotalPages(response.data.pagination.total_pages || Math.ceil((response.data.pagination.total_pages || response.data.users?.length || 0) / limit));
                    }
                } else {
                    setUsers([]);
                    setTotalPages(1);
                }
            } catch (error) {
                console.error('Error fetching users:', error);
                setUsers([]);
                setTotalPages(1);
            } finally {
                if (users.length === 0) {
                    setLoading(false);
                } else {
                    setFetchNewUsersLoading(false);
                }
            }
        }, [page, limit, users.length]);

        const openUserCreationModal = (companyId: string) => {
            const UserCreationForm = () => {
                const [formData, setFormData] = useState({
                    name: '',
                    email: ''
                });
                const [isSubmitting, setIsSubmitting] = useState(false);
                const [errors, setErrors] = useState<{name?: string, email?: string}>({});

                const validateForm = () => {
                    const newErrors: {name?: string, email?: string} = {};
                    
                    if (!formData.name.trim()) {
                        newErrors.name = 'Name is required';
                    }
                    
                    if (!formData.email.trim()) {
                        newErrors.email = 'Email is required';
                    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                        newErrors.email = 'Please enter a valid email address';
                    }
                    
                    setErrors(newErrors);
                    return Object.keys(newErrors).length === 0;
                };

                const handleSubmit = async () => {
                    if (!validateForm()) return;
                    
                    try {
                        setIsSubmitting(true);
                        
                        // Create user API call
                        const response = await Requests.Auth.addCompanyNewUser(companyId, {
                            name: formData.name.trim(),
                            email: formData.email.trim()
                        });
                        
                        if (response.success) {
                            // Close the user creation modal
                            closePopup(userCreationId);
                            // Refresh the users list
                            fetchUsers();
                            // Show success message (you might want to add a toast notification here)
                            console.log('User created successfully. Password sent to email.');
                        } else {
                            setErrors({ email: response.error || 'Failed to create user' });
                        }
                    } catch (error) {
                        console.error('Error creating user:', error);
                        setErrors({ email: 'Failed to create user. Please try again.' });
                    } finally {
                        setIsSubmitting(false);
                    }
                };

                const handleInputChange = (field: 'name' | 'email', value: string) => {
                    setFormData(prev => ({
                        ...prev,
                        [field]: value
                    }));
                    
                    // Clear error when user starts typing
                    if (errors[field]) {
                        setErrors(prev => ({
                            ...prev,
                            [field]: undefined
                        }));
                    }
                };

                return (
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-6">Create New User</h3>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => handleInputChange('name', e.target.value)}
                                    className={`w-full px-3 py-2 border rounded-md bg-bg-1 text-text ${
                                        errors.name ? 'border-red-500' : 'border-border'
                                    } focus:outline-none focus:ring-2 focus:ring-primary`}
                                    placeholder="Enter user's full name"
                                    disabled={isSubmitting}
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    className={`w-full px-3 py-2 border rounded-md bg-bg-1 text-text ${
                                        errors.email ? 'border-red-500' : 'border-border'
                                    } focus:outline-none focus:ring-2 focus:ring-primary`}
                                    placeholder="Enter user's email address"
                                    disabled={isSubmitting}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                                )}
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mt-4">
                                <p className="text-blue-800 text-sm">
                                    ℹ️ A temporary password will be generated and sent to the user&apos;s email address. 
                                    They will be prompted to change it on their first login.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                            <Button
                                variant="outline"
                                onClick={() => closePopup(userCreationId)}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleSubmit}
                                disabled={isSubmitting || !formData.name.trim() || !formData.email.trim()}
                                className="min-w-[120px]"
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Creating...
                                    </div>
                                ) : (
                                    'Create User'
                                )}
                            </Button>
                        </div>
                    </div>
                );
            };

            const userCreationId = openPopup(<UserCreationForm />, {
                size: "md",
                stackBehavior: "hide-behind"
            });
        };

        useEffect(() => {
            fetchUsers();
        }, [fetchUsers]);

        const handlePageChange = (newPage: number) => {
            if (newPage >= 1 && newPage <= totalPages) {
                setPage(newPage);
            }
        };

        const handleLimitChange = (newLimit: number) => {
            setLimit(newLimit);
            setPage(1); // Reset to first page when changing limit
        };
        const changeUserStatus = async (userId: string, newStatus: 'active' | 'inactive') => {
            try{
                setErrors({});
                setChangeUserStatusLoading((prev) => [...prev, userId]);
                const res = await Requests.Auth.changeUserStatus(userId, newStatus);
                if(!res.success){
                    throw new Error(res.error || 'Failed to change user status');
                }
                setChangeUserStatusLoading((prev) => prev.filter((id) => id !== userId));
                setUsers((prevUsers) =>
                    prevUsers.map((user) =>
                        user.id.toString() === userId ? { ...user, status: newStatus } : user
                    )
                );
            }catch(error){
                setErrors((prev) => ({
                    ...prev,
                    [userId]: 'Failed to change user status. Please try again.'
                }) );
                setChangeUserStatusLoading((prev) => prev.filter((id) => id !== userId));
            }
        };

        return (
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-4xl font-bold">Company Users</h3>
                    <Button variant="default" onClick={() => openUserCreationModal(companyId)}>
                        Create User
                    </Button>
                </div>
                {errors && Object.values(errors).length > 0 && (
                    <div className="mb-4">
                        {Object.values(errors).map((errorMsg, index) => ( 
                            <div key={index} className="text-red-500">
                                {errorMsg}
                            </div>
                        ))}
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center py-8">
                        <div className="text-text-muted">Loading users...</div>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto mb-4">
                            <table className="min-w-full text-sm">
                                <thead className="bg-bg-3 text-text-muted">
                                    <tr>
                                        <th className="text-left px-4 py-2">Name</th>
                                        <th className="text-left px-4 py-2">Email</th>
                                        <th className="text-left px-4 py-2">Role</th>
                                        <th className="text-left px-4 py-2">Status</th>
                                        <th className="text-left px-4 py-2">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="text-text-muted">
                                    {users.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-4 py-8 text-center text-text-muted">
                                                No users found for this company
                                            </td>
                                        </tr>
                                    ) : (
                                        users.map((user, index) => (
                                            <tr key={user.id || index} className={cn("border-t hover:bg-bg-2", `${fetchNewUsersLoading ? 'animate-pulse' : ''}`)}>
                                                <td className="px-4 py-3">
                                                    <div className="font-medium text-text">
                                                        {user.name}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="text-text">{user.email}</div>
                                                </td>
                                                <td className="px-4 py-3 flex flex-row gap-2 flex-wrap">
                                                    {user.roles.length > 0 ? user.roles.map((role: UserRole) => (
                                                        <span key={role.id} className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800 text-nowrap">
                                                            {role.name || 'User'}
                                                        </span>
                                                    )) : (
                                                        <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">
                                                            User
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded text-xs ${
                                                        user.status === 'active' 
                                                            ? 'bg-emerald-50 text-emerald-700' 
                                                            : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                        {user.status || 'Active'}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="inline-flex gap-2">
                                                        <Button variant={user.status === 'active' ? "destructive" : "outline"} size="sm" onClick={()=>{changeUserStatus(user.id.toString(), user.status === 'active' ? 'inactive' : 'active')}}>
                                                            <div className='flex flex-row justify-center items-center'>
                                                                {changeUserStatusLoading.includes(user.id.toString()) ? <LoadingSpinner /> : (user.status === 'active' ? 'Disable' : 'Enable')}
                                                            </div>
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Info and Controls */}
                        <div className="flex items-center justify-between border-t pt-4">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-text-muted">Show:</span>
                                    <select
                                        value={limit}
                                        onChange={(e) => handleLimitChange(Number(e.target.value))}
                                        className="border border-border rounded-md px-2 py-1 text-sm bg-bg-1 text-text"
                                    >
                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                    </select>
                                    <span className="text-sm text-text-muted">per page</span>
                                </div>
                            </div>

                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious 
                                        onClick={() => handlePageChange(page - 1)} 
                                        className={page <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                    />
                                </PaginationItem>
                                
                                {/* Current page */}
                                <PaginationItem>
                                    <PaginationLink className='bg-active-overlay cursor-pointer' onClick={() => handlePageChange(page)}>
                                        {page}
                                    </PaginationLink>
                                </PaginationItem>
                                
                                {/* Next page (only show if not last page) */}
                                {page < totalPages && (
                                    <PaginationItem>
                                        <PaginationLink onClick={() => handlePageChange(page + 1)} className="cursor-pointer">
                                            {page + 1}
                                        </PaginationLink>
                                    </PaginationItem>
                                )}
                                
                                {/* Page after next (only show if we have at least 2 more pages) */}
                                {page + 1 < totalPages && (
                                    <PaginationItem>
                                        <PaginationLink onClick={() => handlePageChange(page + 2)} className="cursor-pointer">
                                            {page + 2}
                                        </PaginationLink>
                                    </PaginationItem>
                                )}
                                
                                {/* Ellipsis (only show if there are more pages beyond the displayed ones) */}
                                {page + 2 < totalPages && (
                                    <PaginationItem>
                                        <PaginationEllipsis />
                                    </PaginationItem>
                                )}
                                
                                {/* Last page (only show if we're not already showing it) */}
                                {page + 2 < totalPages && (
                                    <PaginationItem>
                                        <PaginationLink onClick={() => handlePageChange(totalPages)} className="cursor-pointer">
                                            {totalPages}
                                        </PaginationLink>
                                    </PaginationItem>
                                )}
                                
                                <PaginationItem>
                                    <PaginationNext 
                                        onClick={() => handlePageChange(page + 1)} 
                                        className={page >= totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </div>
                    </>
                )}
            </div>
        );
    };

    openPopup(<UsersTableContent />, {
        size: "xl"
    });
};