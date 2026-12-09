// The React Context object for learner progress.
//
// Context lets any component read shared data without passing props
// through every level ("prop drilling").
//
// It lives in its own small file because Vite's instant reload works
// best when a file exports either components OR other values, not both.

import { createContext } from 'react';

export const ProgressContext = createContext(null);
