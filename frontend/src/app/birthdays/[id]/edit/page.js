'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import AppShell from '@/components/AppShell';
import BirthdayForm from '@/components/BirthdayForm';
import ConfirmModal from '@/components/ConfirmModal';
import Toast from '@/components/Toast';
import { useAppUser } from '@/components/Providers';
import { apiFetch } from '@/lib/api';

export default function EditBirthdayPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAppUser();

  const [birthday, setBirthday] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!token || !id) return;
    let active = true;
    setLoading(true);
    apiFetch(`/api/birthdays/${id}`, { token })
      .then((data) => {
        if (active) setBirthday(data.birthday);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token, id]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    try {
      await apiFetch(`/api/birthdays/${id}`, {
        token,
        method: 'PUT',
        body: payload,
      });
      router.push('/birthdays');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await apiFetch(`/api/birthdays/${id}`, {
        token,
        method: 'DELETE',
      });
      router.push('/birthdays');
    } catch (err) {
      setError(err.message);
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Edit Birthday
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Update details, photo, or personal notes for this celebration.
          </p>
        </div>

        <Toast type="error" message={error} onClose={() => setError('')} />

        {loading ? (
          <div className="flex min-h-[260px] items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
          </div>
        ) : birthday ? (
          <BirthdayForm
            initialData={birthday}
            submitting={submitting}
            onSubmit={handleUpdate}
            submitLabel="Save Changes"
            onDeleteClick={() => setConfirmDelete(true)}
          />
        ) : null}

        <ConfirmModal
          open={confirmDelete}
          title={`Delete ${birthday?.friendName}?`}
          message="This will permanently delete this birthday record and any linked memories."
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      </div>
    </AppShell>
  );
}
