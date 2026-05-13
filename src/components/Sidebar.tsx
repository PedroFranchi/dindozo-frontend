import NavItem from './NavItem'

const Sidebar = () => {

    return (
        <main className="bg-[#111] border-r-[0.5px] border-solid border-[#2a2a2a] pt-5 pr-4 pb-5 pl-4 flex flex-col gap-1 w-51 shrink-0 h-screen">
            <div className="flex items-center gap-2 pr-2 pb-10 pl-2 border-b-2 border-[#2a2a2a] mb-4">
                <div className="w-7.5 h-7.5 bg-[#22c55e] rounded-lg flex items-center justify-center font-bold text-sm text-[#0a1a0f] shrink-0">Dz</div>
                <span className="text-base font-bold text-[#f5f5f5]">DinDo<span className='text-[#6366f1]'>Zo</span></span>
            </div>
            <NavItem to="/" icon="ti-layout-dashboard" label="Dashboard" />
            <NavItem to="/transactions" icon="ti-arrows-right-left" label="Transações" />
            <NavItem to="/categories" icon="ti-chart-pie" label="Categorias" />
            <NavItem to="/savings" icon="ti-pig-money" label="Economias" />
            <NavItem to="/import" icon="ti-upload" label="Importar" />
            <div className="mt-auto pt-4 border-t-[0.5px] border-solid border-[#2a2a2a] flex flex-col gap-1">
                <NavItem to="/settings" icon="ti-settings" label="Configurações" />
            </div>
        </main>
    )
}

export default Sidebar