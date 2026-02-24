export const COURSES = [
    { id: 'CS101', name: 'Introduction to Computer Science', instructor: 'Dr. Alan Turing' },
    { id: 'CS102', name: 'Data Structures & Algorithms', instructor: 'Prof. Grace Hopper' },
    { id: 'PHY201', name: 'Quantum Mechanics', instructor: 'Dr. Richard Feynman' },
    { id: 'MAT301', name: 'Linear Algebra', instructor: 'Prof. Emmy Noether' },
    { id: 'ENG101', name: 'Creative Writing', instructor: 'Dr. Maya Angelou' }
];

export const getCourseById = (id) => COURSES.find(c => c.id === id);
