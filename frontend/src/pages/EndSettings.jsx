import { useState } from 'react'
import DashboardLayout from '../Components/layout/DashboardLayout'
import { useFinance } from '../context/FinanceContext'

function EndSettings() {
  const { userProfile, updateProfile } = useFinance()
  const [formData, setFormData] = useState({
    fullName: userProfile.fullName,
    email: userProfile.email,
    incomeGoal: userProfile.incomeGoal,
    savingsTarget: userProfile.savingsTarget,
    newPassword: '',
    confirmPassword: '',
  })
  const [status, setStatus] = useState({ type: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (status.message) setStatus({ type: '', message: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.newPassword !== formData.confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match. Please try again.' })
      return
    }

    updateProfile({
      fullName: formData.fullName,
      email: formData.email,
      incomeGoal: formData.incomeGoal,
      savingsTarget: formData.savingsTarget,
    })

    setStatus({ type: 'success', message: 'Your settings have been saved successfully.' })
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-[#5b3df5] transition'
  const labelClass = 'block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2'

  return (
    <DashboardLayout title={"Settings"}>
      <form onSubmit={handleSubmit} className='w-full space-y-5'>
        {/* Profile Information */}
        <div className='bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 lg:p-7'>
          <h3 className='text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mb-5'>
            Profile Information
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
              <label htmlFor='fullName' className={labelClass}>Full Name</label>
              <input
                id='fullName'
                name='fullName'
                type='text'
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor='email' className={labelClass}>Email Address</label>
              <input
                id='email'
                name='email'
                type='email'
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor='incomeGoal' className={labelClass}>Monthly Income Goal</label>
              <input
                id='incomeGoal'
                name='incomeGoal'
                type='number'
                value={formData.incomeGoal}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor='savingsTarget' className={labelClass}>Monthly Savings Target</label>
              <input
                id='savingsTarget'
                name='savingsTarget'
                type='number'
                value={formData.savingsTarget}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className='bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 lg:p-7'>
          <h3 className='text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mb-5'>
            Security
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div>
              <label htmlFor='newPassword' className={labelClass}>New Password</label>
              <input
                id='newPassword'
                name='newPassword'
                type='password'
                value={formData.newPassword}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor='confirmPassword' className={labelClass}>Confirm Password</label>
              <input
                id='confirmPassword'
                name='confirmPassword'
                type='password'
                value={formData.confirmPassword}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className='mt-6 flex flex-col sm:flex-row sm:items-center gap-4'>
            <button
              type='submit'
              className='px-5 sm:px-6 py-3 bg-[#5b3df5] text-white rounded-lg text-sm font-medium hover:bg-[#4c30d9] active:bg-[#4329c4] transition cursor-pointer self-start'
            >
              Save Settings
            </button>

            {status.message && (
              <p
                className={`text-sm ${
                  status.type === 'error'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </div>
      </form>
    </DashboardLayout>
  )
}

export default EndSettings