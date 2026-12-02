use laravel::db;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

// 一覧表示用の構造体
#[derive(Debug, Serialize, db::FromRow)]
pub struct TaskRow {
    pub id: i64,
    pub title: String,
    pub completed: bool,
}

// 登録・更新時の入力チェック
#[laravel::input]
#[validate(anyone)]
pub struct TaskInput {
    #[validate(required, max_length(255))]
    pub title: String,
    pub completed: bool,
}

// Read：一覧取得
pub async fn index() -> laravel::Result<Page> {
    let tasks = db::query!(
        "SELECT id, title, completed
         FROM tasks ORDER BY id ASC"
    )
    .select_as::<TaskRow>()
    .await?;

    Ok(inertia::render("Tasks/Index", props! { tasks }))
}

// Create：新規登録
pub async fn store(Valid(input): Valid<TaskInput>) -> laravel::Result<Redirect> {
    let title = input.title;
    let completed = input.completed;

    db::query!(
        "INSERT INTO tasks
         (title, completed, created_at, updated_at)
         VALUES ({title}, {completed}, NOW(), NOW())"
    )
    .insert()
    .await?;

    Ok(redirect!(index))
}

// Update：更新処理
pub async fn update(Params(id): Params<i64>, Valid(input): Valid<TaskInput>) -> laravel::Result<Redirect> {
    let title = input.title;
    let completed = input.completed;

    db::query!(
        "UPDATE tasks
         SET title = {title},
             completed = {completed},
             updated_at = NOW()
         WHERE id = {id}"
    )
    .update()
    .await?;

    Ok(redirect!(index))
}

// Delete：削除処理
pub async fn destroy(Params(id): Params<i64>) -> laravel::Result<Redirect> {
    db::query!("DELETE FROM tasks WHERE id = {id}").delete().await?;

    Ok(redirect!(index))
}
