// The photographs, in the order they appear.
//
// "film" fills the Photography page, whose menu link shows up with the first picture.
// "life" appears at the end of the Activities page.
//
// Each picture needs two files of the same name: photos/film/NAME.jpg for the large view and
// photos/film/small/NAME.jpg for the grid. tools/add-photos.py makes both and prints the
// entry to paste here. Everything after "alt" is optional.
//
// {
//   file: 'turkey-run-01.jpg',
//   width: 2400,
//   height: 1600,
//   alt: 'Sunlight on the floor of a narrow sandstone canyon', // what the picture shows
//   title: 'Sandstone, early morning',
//   place: 'Turkey Run State Park, Indiana',
//   date: 'October 2026',
//   camera: '',
//   film: '',
// },

const PHOTOS = {
  film: [],
  life: [],
};
