import { useEffect, useState } from 'react'
import { useTopbar } from '../contexts/TopbarContext'
import KpiCard from '../components/KpiCard.tsx'
import RevenueChart from '../components/RevenueChart.tsx'

import { fetch_summary } from '../api/summary.ts'
import type { Summary } from '../types/summary.ts'
import type { TransactionResponse } from '../types/transaction.ts'
import { list_transactions } from '../api/transactions.ts'
import type { MonthlySummary } from '../types/summary.ts'
import { fetch_monthly_summary } from '../api/summary.ts'

const Dashboard = () => {
  const { setTitle, setActions } = useTopbar()
  const [summary, setSummary] = useState<Summary | null>(null)
  const [transactions, setTransactions] = useState<TransactionResponse[] | null>(null)
  const [monthlyData, setMonthlyData] = useState<MonthlySummary[]>([])

  useEffect(() => {
    setTitle('Visão geral')
    setActions(<span className="bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-3xl py-1 px-3 text-xs text-[#a3a3a3] inline-flex items-center gap-1"><i className="ti ti-calendar"></i> Maio 2026 <i className="ti ti-chevron-down"></i></span>)

    const load = async () => {
      const monthly = await fetch_monthly_summary()
      if (monthly) setMonthlyData(monthly)
      const [summaryData, transactionsData] = await Promise.all([
        fetch_summary(),
        list_transactions(0, 7)
      ])
      if (summaryData) setSummary(summaryData)
      if (transactionsData) setTransactions(transactionsData)
    }
    load()

  }, [])

  return (
    <header className='flex flex-col m-4'>
      <div className='flex w-full gap-2.5 mb-4'>
        <KpiCard label="Saldo Total" value={summary?.total_balance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '0,00'} icon="ti ti-wallet" color="text-white" bottomLabel="Atualizado hoje" />
        <KpiCard label="Receitas" value={summary?.total_income.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '0,00'} icon="ti ti-arrow-down" color="text-[#22c55e]" bottomLabel="+12% vs abril" />
        <KpiCard label="Despesas" value={summary?.total_expenses.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? '0,00'} icon="ti ti-arrow-up" color="text-[#ef4444]" bottomLabel="-8% vs abril" />
      </div>
      <div className='flex w-full justify-between items-stretch'>
        <div className='bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-xl py-3.5 px-4 w-[66.40%] overflow-hidden flex flex-col gap-5'>
          <span className='text-md font-medium text-[#a3a3a3] mb-3.5'>
            Receitas x despesas — últimos 6 meses
          </span>
          <RevenueChart data={monthlyData} />
        </div>
        <div className='bg-[#1a1a1a] border-[0.5px] border-solid border-[#2a2a2a] rounded-xl py-3.5 px-4 w-[33%] flex flex-col'>
          <span className='text-md font-medium text-[#a3a3a3] mb-3.5'>
            Últimas transações
          </span>
          {transactions && transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between py-5 border-b-[0.5px] border-solid border-[#1e1e1e]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 bg-[#1a2e1a]">
                  <i className="ti ti-building-bank text-[#22c55e]"></i>
                </div>
                <div>
                  <div className="text-sm text-[#e5e5e5] truncate max-w-40">{transaction.description}</div>
                  <div className="text-md text-[#555]">{transaction.type === 'income' ? 'Receita' : 'Despesa'}</div>
                </div>
              </div>
              <span className={transaction.type === 'income' ? 'text-sm font-medium text-[#22c55e]' : 'text-sm font-medium text-[#ef4444]'}>
                {transaction.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Dashboard