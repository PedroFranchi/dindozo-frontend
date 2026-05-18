interface KpiCardProps {
    label: string
    value: string | number
    icon?: string
    color?: string
    bottomLabel?: string
}

function KpiCard({ label, value, icon, color, bottomLabel }: KpiCardProps) {
    return (
        <div className="bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-xl py-3.5 px-4 w-full h-28">
            <div className="text-md text-[#555] flex items-center gap-2 mb-1">
                {icon && <i className={`ti ${icon}`}></i>}
                {label}
            </div>
            <div className={`text-2xl font-bold ${color}`}>
                {value}
            </div>
            <div className="text-md text-[#555]">
                {bottomLabel}
            </div>
        </div>
    )
}

export default KpiCard
