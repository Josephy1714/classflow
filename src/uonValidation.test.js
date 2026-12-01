import test from 'node:test';
import assert from 'node:assert/strict';
import {isUonTimetableText} from './uonValidation.js';

test('accepts an explicit University of Nairobi heading',()=>{
  assert.equal(isUonTimetableText('UNIVERSITY OF NAIROBI — Faculty timetable'),true);
});

test('accepts the supported UoN MATH-BSc-SDS timetable header',()=>{
  assert.equal(isUonTimetableText('MATH-Bsc-SDS YEAR 2'),true);
});

test('rejects a timetable that does not identify as UoN',()=>{
  assert.equal(isUonTimetableText('Example State University timetable — Computer Science'),false);
});
