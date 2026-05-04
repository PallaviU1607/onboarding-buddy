import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { mockUsers } from '../src/mocks/users';
import { 
  mockTaskTemplates, 
  mockPersonalizedTasks, 
  mockTaskReviews, 
  mockTaskDependencies 
} from '../src/mocks/tasks';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, '../db.json');

const initialDb = {
  users: mockUsers,
  taskTemplates: mockTaskTemplates,
  personalizedTasks: mockPersonalizedTasks,
  taskReviews: mockTaskReviews,
  taskDependencies: mockTaskDependencies
};

fs.writeFileSync(dbPath, JSON.stringify(initialDb, null, 2));
console.log('Successfully generated db.json with mock data');
