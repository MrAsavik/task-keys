import { useState } from 'react';
import type { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const direction = props.sorting === 'ASC' ? 1 : -1;
    const items = [...props.initialData].sort(
        (a, b) => direction * (a.id - b.id),
    );

    return (
        <ul>
            {items.map((item) => (
                <EditableItem key={item.id} initialName={item.name} />
            ))}
        </ul>
    );
}

function EditableItem({ initialName }: { initialName: string }) {
    const [name, setName] = useState(initialName);
    const [draft, setDraft] = useState<string | null>(null);

    return (
        <li>
            {draft === null ? (
                <button type="button" onClick={() => setDraft(name)}>
                    {name}
                </button>
            ) : (
                <input
                    aria-label="Редактировать имя"
                    autoFocus
                    value={draft}
                    onChange={(event) => setDraft(event.currentTarget.value)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            setName(draft);
                            setDraft(null);
                        } else if (event.key === 'Escape') {
                            setDraft(null);
                        }
                    }}
                />
            )}
        </li>
    );
}
