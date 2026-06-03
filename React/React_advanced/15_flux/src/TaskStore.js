// TaskStore.js

import { EventEmitter } from  'events';
import AppDispatcher from './Dispatcher';

const tasks = [];

class TaskStore extends EventEmitter {
    getTasks() {
        return tasks;
    }

    addTask(task){
        tasks.push(task);
        this.emit('change');
    }

    handleActions(action) {
        switch (action.actionType) {
            case 'ADD_TASK' :
                this.addTask(action.payload);
                break;
            default:
                // Do Nothing
        }
    }
}

const taskStore = new TaskStore();

// Register the store to listen for dispatcher actions

AppDispatcher.register(taskStore.handleActions.bind(taskStore));

export default taskStore;