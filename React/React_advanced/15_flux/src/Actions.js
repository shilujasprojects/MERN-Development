// Action.js

import AppDispatcher from './Dispatcher';

export const TaskActions = {
    addTask(task) {
        AppDispatcher.dispatch({
            actionType : 'ADD_TASK',
            payload : task,
        });
    },
};