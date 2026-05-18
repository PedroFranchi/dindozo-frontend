import { useEffect, useState } from 'react'
import { useTopbar } from '../contexts/TopbarContext'
import KpiCard from '../components/KpiCard.tsx'
import { list_transactions, count_transactions } from '../api/transactions.ts'
import type { TransactionResponse } from '../types/transaction.ts'
import { fetch_summary } from '../api/summary.ts'
import type { Summary } from '../types/summary.ts'


const Transactions = () => {
  const { setTitle, setActions } = useTopbar()
  const [activeFilter, setActiveFilter] = useState<'all' | 'income' | 'expense'>('all')
  const [transactions, setTransactions] = useState<TransactionResponse[] | null>(null)
  const [summary, setSummary] = useState<Summary | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(0)
  const limit = 10
  const [total, setTotal] = useState(0)


  useEffect(() => {
    setTitle('Transações')
    setActions(<div>
      <span className="bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-3xl py-1 px-3 text-md text-[#a3a3a3] inline-flex items-center gap-2">
        <i className="ti ti-calendar"></i>
        Maio 2026
        <i className="ti ti-chevron-down"></i>
      </span>
      <span className="border-[0.5px] border-solid border-[#6366f1] text-[#6366f1] bg-[#0e0e1f] rounded-full m-5 text-md px-3 py-1">
        <i className="ti ti-plus"></i> Adicionar</span>
    </div>
    )
  }, [])

  useEffect(() => {
    const load = async () => {
      const count = await count_transactions()
      if (count) setTotal(count)
      const [data, summaryData] = await Promise.all([
        list_transactions(page * limit, limit),
        fetch_summary()
      ])
      if (data) setTransactions(data)
      if (summaryData) setSummary(summaryData)
    }
    load()
  }, [page])

  return (
    <header className='flex flex-col m-4 min-h-[calc(100vh-120px)]'>
      <div className='flex w-full gap-2.5 mb-4'>
        <KpiCard label="Total de entradas" value={summary?.total_income.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '0,00'} color="text-[#22c55e]" />
        <KpiCard label="Total de saídas" value={summary?.total_expenses.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '0,00'} color="text-[#ef4444]" />
        <KpiCard label="Resultado do mês" value={summary?.total_balance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '0,00'} color="text-white" />
      </div>
      <div className='flex w-full gap-4'>
        <div className='bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-lg py-1.5 px-3 flex items-center gap-1.5 w-sm'>
          <i className="ti ti-search text-md text-[#a3a3a3]"></i>
          <input
            type="text"
            placeholder="Buscar transação..."
            className="bg-transparent text-md text-[#a3a3a3] outline-none w-full placeholder-[#555]"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setActiveFilter('all')}
          className={activeFilter === 'all' ? 'border-[#22c55e] text-[#22c55e] bg-[#0d1f0d] rounded-2xl py-1.5 px-6' : 'border-[#2a2a2a] text-[#a3a3a3] rounded-2xl py-1.5 px-6'}
        >
          Todos
        </button>
        <button
          onClick={() => setActiveFilter('income')}
          className={activeFilter === 'income' ? 'border-[#22c55e] text-[#22c55e] bg-[#0d1f0d] rounded-2xl py-1.5 px-6' : 'border-[#2a2a2a] text-[#a3a3a3] rounded-2xl py-1.5 px-6'}
        >
          Receitas
        </button>
        <button
          onClick={() => setActiveFilter('expense')}
          className={activeFilter === 'expense' ? 'border-[#22c55e] text-[#22c55e] bg-[#0d1f0d] rounded-2xl py-1.5 px-6' : 'border-[#2a2a2a] text-[#a3a3a3] rounded-2xl py-1.5 px-6'}
        >
          Despesas
        </button>
        <button
          className='border-[#2a2a2a] text-[#a3a3a3] rounded-2xl py-1.5 px-6'
        >
          <i className="ti ti-tag"></i> Categoria
        </button>
      </div>
      <div className='bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-xl overflow-hidden my-5'>
        <table className="w-full">
          <thead>
            <tr className="border-b-[0.5px] border-[#2a2a2a]">
              <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-3 px-4">Descrição</th>
              <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-3 px-4">Categoria</th>
              <th className="text-left text-xs font-medium text-[#555] uppercase tracking-wider py-3 px-4">Data</th>
              <th className="text-right text-xs font-medium text-[#555] uppercase tracking-wider py-3 px-4">Valor</th>
              <th className="text-right text-xs font-medium text-[#555] uppercase tracking-wider py-3 px-4">Origem</th>
            </tr>
          </thead>
          <tbody>
            {transactions && transactions.filter(t => activeFilter === 'all' || t.type === activeFilter).filter(t => t.description.toLowerCase().includes(searchTerm.toLowerCase())).map((transaction) => (
              <tr key={transaction.id} className="border-b-[0.5px] border-[#1e1e1e]">
                <td className="py-3 px-4 text-md text-[#e5e5e5]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 bg-[#1a2e1a]">
                      <i className="ti ti-building-bank text-[#22c55e]"></i>
                    </div>
                    <div>
                      <div className="text-md text-[#e5e5e5] truncate max-w-40">{transaction.description}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className={transaction.type === 'income' ? 'text-sm text-[#22c55e]' : 'text-sm text-[#ef4444]'}>
                    {transaction.type === 'income' ? 'Receita' : 'Despesa'}
                  </span>
                </td>
                <td className="py-3 px-4 text-md text-[#555]">{new Date(transaction.date).toLocaleDateString('pt-BR')}</td>
                <td className={`py-3 px-4 text-md text-right ${transaction.type === 'income' ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                  {transaction.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </td>
                <td className="py-3 px-4 text-md text-right text-[#6366f1] ">{transaction.origin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="flex items-center justify-between py-3 px-4 mt-auto">
        <span className="text-sm text-[#555]">
          Mostrando {page * limit + 1}–{Math.min((page + 1) * limit, total)} de {total} transações
        </span>
        <div className="flex gap-1 items-center">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-8 h-8 rounded-lg border-[0.5px] border-[#2a2a2a] text-[#a3a3a3] text-sm disabled:opacity-30"
          >
            <i className="ti ti-chevron-left"></i>
          </button>

          {Array.from({ length: Math.ceil(total / limit) }, (_, i) => i)
            .slice(Math.max(0, Math.min(page - 1, Math.ceil(total / limit) - 3)), Math.min(Math.ceil(total / limit), Math.max(3, page + 2)))
            .map(i => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={page === i
                  ? 'w-8 h-8 rounded-lg border-[0.5px] border-[#22c55e] text-[#22c55e] text-sm'
                  : 'w-8 h-8 rounded-lg border-[0.5px] border-[#2a2a2a] text-[#a3a3a3] text-sm'
                }
              >
                {i + 1}
              </button>
            ))}

          <button
            onClick={() => setPage(p => Math.min(Math.ceil(total / limit) - 1, p + 1))}
            disabled={page >= Math.ceil(total / limit) - 1}
            className="w-8 h-8 rounded-lg border-[0.5px] border-[#2a2a2a] text-[#a3a3a3] text-sm disabled:opacity-30"
          >
            <i className="ti ti-chevron-right"></i>
          </button>
        </div>
      </footer>
    </header>
  )
}

export default Transactions