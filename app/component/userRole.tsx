export default function UserRole({ role }: { role: any }) {
    let content = 'GUEST';
    if (role === 'Administrator') {
        content = 'Admin';
    } else if (role === 'Staff') {
        content = 'STAFF';
    } else if (role === 'Customer') {
        content = 'CUSTOMER';
    }

    return (
        <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs text-white">
    {content}
        </span>

    );
}