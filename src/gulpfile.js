
import gulp from 'gulp';
import shell from 'gulp-shell';

import gulp from 'gulp';
import shell from 'gulp-shell';

gulp.task('default', shell.task([
  'npx parcel src/index.html'
]));

gulp.task('test', shell.task([
  'npx jest'
]));

gulp.task('default', shell.task([
  'npx parcel src/index.html'
]));
