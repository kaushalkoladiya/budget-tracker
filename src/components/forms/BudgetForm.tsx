'use client';

import { useState } from 'react';
import { FiPlus, FiDollarSign, FiCalendar } from 'react-icons/fi';

import { Button } from '@/components/ui/Button';
import { Category, createBudget, BUDGET_PERIODS, Budget } from '@/types/models';

interface BudgetFormProps {
  categories: Category[];
  onSuccess: (budget: Budget) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

export default function BudgetForm({
  categories,
  onSuccess,
  onCancel,
  submitLabel = 'Create Budget',
}: BudgetFormProps) {
  const [formData, setFormData] = useState({
    categoryId: '',
    subcategoryId: '',
    amount: '',
    period: BUDGET_PERIODS.MONTHLY,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.categoryId) {
      alert('Please select a category');
      return;
    }

    if (!formData.amount || isNaN(Number(formData.amount)) || Number(formData.amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    const newBudget = createBudget({
      categoryId: formData.categoryId,
      subcategoryId: formData.subcategoryId || undefined,
      amount: Number(formData.amount),
      period: formData.period,
      startDate: new Date(formData.startDate).getTime(),
      endDate: formData.endDate ? new Date(formData.endDate).getTime() : undefined,
    });

    onSuccess(newBudget);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
          </label>
          <select
            id="categoryId"
            name="categoryId"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            value={formData.categoryId}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            {categories
              .filter(c => !c.incomeOnly)
              .map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="subcategoryId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Subcategory (Optional)
          </label>
          <select
            id="subcategoryId"
            name="subcategoryId"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            value={formData.subcategoryId}
            onChange={handleChange}
          >
            <option value="">All subcategories</option>
            {formData.categoryId &&
              categories
                .find(c => c.id === formData.categoryId)
                ?.subcategories?.map(sub => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Budget Amount
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiDollarSign className="text-gray-400" />
            </div>
            <input
              type="number"
              id="amount"
              name="amount"
              placeholder="0.00"
              step="0.01"
              min="0.01"
              className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="period" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Budget Period
          </label>
          <select
            id="period"
            name="period"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            value={formData.period}
            onChange={handleChange}
            required
          >
            <option value={BUDGET_PERIODS.WEEKLY}>Weekly</option>
            <option value={BUDGET_PERIODS.MONTHLY}>Monthly</option>
            <option value={BUDGET_PERIODS.YEARLY}>Yearly</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Start Date
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiCalendar className="text-gray-400" />
            </div>
            <input
              type="date"
              id="startDate"
              name="startDate"
              className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            End Date (Optional)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiCalendar className="text-gray-400" />
            </div>
            <input
              type="date"
              id="endDate"
              name="endDate"
              className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              value={formData.endDate}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" leftIcon={<FiPlus />}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
