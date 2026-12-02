import { useForm, router } from '@inertiajs/react';

type Task = {
    id: number;
    title: string;
    completed: boolean;
};

type Props = {
    tasks: Task[];
};

export default function Index({ tasks }: Props) {

    const form = useForm({
        title: '',
        completed: false,
    });

    // 新規登録
    const store = (e: React.FormEvent) => {
        e.preventDefault();

        form.post('/tasks', {
            onSuccess: () => form.reset(),
        });
    };

    // 更新
    const update = (task: Task) => {

        const title = window.prompt(
            'タスク名を変更',
            task.title
        );

        if (title === null) return;

        router.put(`/tasks/${task.id}`, {
            title: title,
            completed: task.completed,
        });
    };

    // 完了状態の切り替え
    const toggle = (task: Task) => {

        router.put(`/tasks/${task.id}`, {
            title: task.title,
            completed: !task.completed,
        });
    };

    // 削除
    const destroy = (id: number) => {

        if (!window.confirm('削除しますか？')) {
            return;
        }

        router.delete(`/tasks/${id}`);
    };

    return (
        <div className="p-8 max-w-3xl mx-auto">

            <h1 className="text-3xl font-bold mb-6">
                タスク管理
            </h1>

            {/* 新規登録フォーム */}
            <form onSubmit={store} className="mb-6">

                <input
                    type="text"
                    value={form.data.title}
                    onChange={(e) =>
                        form.setData('title', e.target.value)
                    }
                    className="border rounded p-2 mr-2"
                    placeholder="タスク名"
                />

                <button
                    type="submit"
                    disabled={form.processing}
                    className="bg-red-600 text-white p-2 rounded"
                >
                    登録
                </button>

                {form.errors.title && (
                    <p className="text-red-500">
                        {form.errors.title}
                    </p>
                )}

            </form>

            {/* 一覧表示 */}
            <table className="w-full border">

                <thead>
                    <tr className="bg-gray-100 text-black">
                        <th className="p-2">ID</th>
                        <th className="p-2">タスク名</th>
                        <th className="p-2">状態</th>
                        <th className="p-2">操作</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => (
                        <tr key={task.id} className="border-b">

                            <td className="p-2">
                                {task.id}
                            </td>

                            <td className="p-2">
                                {task.title}
                            </td>

                            <td className="p-2">
                                <button
                                    onClick={() => toggle(task)}
                                >
                                    {task.completed
                                        ? '完了'
                                        : '未完了'}
                                </button>
                            </td>

                            <td className="p-2">

                                <button
                                    onClick={() => update(task)}
                                    className="text-blue-500 mr-3"
                                >
                                    編集
                                </button>

                                <button
                                    onClick={() => destroy(task.id)}
                                    className="text-red-500"
                                >
                                    削除
                                </button>

                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}