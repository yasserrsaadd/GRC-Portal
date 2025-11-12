
const EngagementDetails = ({ engagement }: { engagement: any }) => {
    return (
        <div>
            <h3>{engagement.name}</h3>
            <h3>{engagement.quarter}</h3>
        </div>
    )
}

export default EngagementDetails