'use client';

import { useForm } from 'react-hook-form';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { CreateIncidentSchema, type CreateIncident } from '@ops/shared';

const severities = ['low', 'medium', 'high', 'critical'] as const;

const severityStyles: Record<string, string> = {
  low: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  medium:
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

export default function IncidentsForm({
  onSuccess,
  onCancel,
}: {
  onSuccess?: () => void;
  onCancel?: () => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateIncident>({
    resolver: standardSchemaResolver(CreateIncidentSchema),
    defaultValues: {
      title: '',
      description: '',
      severity: 'medium',
      assigneeId: null,
    },
  });

  const selectedSeverity = watch('severity');

  const onSubmit = async (data: CreateIncident) => {
    const res = await fetch('/api/incidents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create incident');
    onSuccess?.();
  };

  const inputClass =
    'w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-500';
  const labelClass =
    'block text-sm font-medium text-zinc-700 dark:text-zinc-300';
  const errorClass = 'mt-1 text-xs text-red-500';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Title */}
      <div>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
        <label htmlFor="title" className={labelClass}>
          Title
        </label>
        <input
          id="title"
          placeholder="e.g. API latency spike in us-east-1"
          className={`mt-1 ${inputClass}`}
          {...register('title')}
        />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          placeholder="What happened? What's the impact?"
          className={`mt-1 resize-none ${inputClass}`}
          {...register('description')}
        />
        {errors.description && (
          <p className={errorClass}>{errors.description.message}</p>
        )}
      </div>

      {/* Severity */}
      <div>
        <label className={labelClass}>Severity</label>
        <div className="mt-1.5 flex gap-2">
          {severities.map((s) => (
            <label
              key={s}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium capitalize transition-all ${
                selectedSeverity === s
                  ? severityStyles[s]
                  : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
              }`}
            >
              <input
                type="radio"
                value={s}
                className="sr-only"
                {...register('severity')}
              />
              {s}
            </label>
          ))}
        </div>
        {errors.severity && (
          <p className={errorClass}>{errors.severity.message}</p>
        )}
      </div>

      {/* Assignee ID */}
      <div>
        <label htmlFor="assigneeId" className={labelClass}>
          Assignee ID <span className="text-zinc-400">(optional)</span>
        </label>
        <input
          id="assigneeId"
          placeholder="UUID of the assignee, or leave blank"
          className={`mt-1 ${inputClass}`}
          {...register('assigneeId', {
            setValueAs: (v: string) => (v === '' ? null : v),
          })}
        />
        {errors.assigneeId && (
          <p className={errorClass}>{errors.assigneeId.message}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-4 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {isSubmitting ? 'Creating…' : 'Create Incident'}
        </button>
      </div>
    </form>
  );
}
