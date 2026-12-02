use laravel::prelude::*;

// use crate::http::handlers::welcome;
use crate::http::handlers::{tasks, welcome};

// pub fn routes(route: &mut Router) {
//     route.get("/", welcome::show);

//     route.fallback(async || laravel::abort(404));
// }

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    // CRUD
    route.get("/tasks", tasks::index);
    route.post("/tasks", tasks::store);
    route.put("/tasks/{id}", tasks::update);
    route.delete("/tasks/{id}", tasks::destroy);

    route.fallback(async || laravel::abort(404));
}
