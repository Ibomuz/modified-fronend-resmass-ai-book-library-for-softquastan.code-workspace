import { Book, Recommendation, ReadingList } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// =====================
// Books
// =====================
export async function getBooks(): Promise<Book[]> {
  const response = await fetch(`${API_BASE_URL}/BOOKS`);
  if (!response.ok) throw new Error('Failed to fetch books');
  return await response.json();
}

export async function getBook(id: string): Promise<Book | null> {
  const response = await fetch(`${API_BASE_URL}/BOOKS/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Failed to fetch book');
  return await response.json();
}

export async function createBook(book: Omit<Book, 'id'>): Promise<Book> {
  const response = await fetch(`${API_BASE_URL}/BOOKS`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  if (!response.ok) throw new Error('Failed to create book');
  return await response.json();
}

export async function updateBook(id: string, book: Partial<Book>): Promise<Book> {
  const response = await fetch(`${API_BASE_URL}/BOOKS/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  if (!response.ok) throw new Error('Failed to update book');
  return await response.json();
}

export async function deleteBook(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/BOOKS/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error('Failed to delete book');
}

// =====================
// Recommendations
// =====================
export async function getRecommendations(query: string): Promise<Recommendation[]> {
  const response = await fetch(`${API_BASE_URL}/recommendations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (!response.ok) throw new Error('Failed to get recommendations');
  const data = await response.json();
  return data.recommendations;
}

// =====================
// Reading Lists
// (مؤقتًا حتى لو API عندكم مختلف)
// =====================
export async function getReadingLists(): Promise<ReadingList[]> {
  // إذا API صاحبك للـ ReadingLists مش جاهز، خلّيه يرجّع [] عشان ما يطيح الموقع
  // وإذا جاهز عدّل المسار للـ endpoint الصح.
  const response = await fetch(`${API_BASE_URL}/reading-lists`);
  if (!response.ok) return []; // مؤقتًا بدل ما نكسر الصفحة
  return await response.json();
}

export async function createReadingList(payload: Partial<ReadingList> = {}): Promise<ReadingList> {
  // إذا API مش جاهز، رجّع object مؤقت
  // إذا جاهز عدّل المسار للـ endpoint الصح.
  const response = await fetch(`${API_BASE_URL}/reading-lists`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    // مؤقتًا: لا نكسر الصفحة
    return {
      id: Date.now().toString(),
      name: payload.name ?? 'New List',
      description: payload.description ?? '',
      bookIds: payload.bookIds ?? [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: (payload as any).userId ?? '',
    } as ReadingList;
  }

  return await response.json();
}
