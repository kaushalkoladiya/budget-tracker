'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

import BudgetForm from '@/components/forms/BudgetForm';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { budgetStorage, categoryStorage } from '@/lib/storage/localStorage';
import { Budget, Category } from '@/types/models';

export default function NewBudgetPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      setCategories(categoryStorage.getAll());
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSuccess = (newBudget: Budget) => {
    try {
      const existingBudgets = budgetStorage.getAll();
      budgetStorage.save([...existingBudgets, newBudget]);
      router.push('/budgets');
    } catch (error) {
      console.error('Error saving budget:', error);
      alert('Failed to save budget');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link href="/budgets">
          <Button variant="ghost" size="sm" leftIcon={<FiArrowLeft />} className="mb-4">
            Back to Budgets
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Budget</h1>
        <p className="text-gray-600 dark:text-gray-300">Set a spending limit for a category</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>New Budget</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500" />
              </div>
            ) : categories.filter(c => !c.incomeOnly).length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  You need at least one expense category before creating a budget.
                </p>
                <Link href="/categories">
                  <Button>Add Category</Button>
                </Link>
              </div>
            ) : (
              <BudgetForm
                categories={categories}
                onSuccess={handleSuccess}
                onCancel={() => router.push('/budgets')}
              />
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
