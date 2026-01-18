export interface University {
    id: string;
    name: string;
}

export interface College {
    id: string;
    universityId: string;
    name: string;
}

export interface Department {
    id: string;
    name: string;
}

export const universities: University[] = [
    { id: 'u1', name: 'University of Kerala' },
    { id: 'u2', name: 'Anna University' },
    { id: 'u3', name: 'Mumbai University' },
    { id: 'u4', name: 'Delhi University' },
    { id: 'u5', name: 'VTU' },
];

export const colleges: College[] = [
    // Kerala University
    { id: 'c1', universityId: 'u1', name: 'College of Engineering Trivandrum (CET)' },
    { id: 'c2', universityId: 'u1', name: 'Government Engineering College Barton Hill' },
    { id: 'c3', universityId: 'u1', name: 'Mar Ivanios College' },
    // Anna University
    { id: 'c4', universityId: 'u2', name: 'College of Engineering, Guindy' },
    { id: 'c5', universityId: 'u2', name: 'Madras Institute of Technology' },
    { id: 'c6', universityId: 'u2', name: 'SSN College of Engineering' },
    // Mumbai University
    { id: 'c7', universityId: 'u3', name: 'St. Xavier\'s College, Mumbai' },
    { id: 'c8', universityId: 'u3', name: 'Veermata Jijabai Technological Institute (VJTI)' },
    // Delhi University
    { id: 'c9', universityId: 'u4', name: 'Hansraj College' },
    { id: 'c10', universityId: 'u4', name: 'Miranda House' },
    { id: 'c11', universityId: 'u4', name: 'St. Stephens College' },
    // VTU
    { id: 'c12', universityId: 'u5', name: 'R.V. College of Engineering' },
    { id: 'c13', universityId: 'u5', name: 'B.M.S. College of Engineering' },
    { id: 'c14', universityId: 'u5', name: 'M.S. Ramaiah Institute of Technology' },
];

export const departments: Department[] = [
    { id: 'd1', name: 'Computer Science & Engineering' },
    { id: 'd2', name: 'Electronics & Communication' },
    { id: 'd3', name: 'Mechanical Engineering' },
    { id: 'd4', name: 'Civil Engineering' },
    { id: 'd5', name: 'Information Technology' },
    { id: 'd6', name: 'Electrical & Electronics' },
    { id: 'd7', name: 'Physics' },
    { id: 'd8', name: 'Mathematics' },
    { id: 'd9', name: 'Commerce' },
    { id: 'd10', name: 'Economics' },
];

// Reuse previous syllabus and paper data but with updated IDs if needed
export const syllabusData = [
    {
        id: 's1',
        universityId: 'u1',
        departmentId: 'd1',
        semester: 1,
        subject: 'Engineering Mathematics I',
        description: 'Calculus, Linear Algebra and Complex Numbers.',
    },
    {
        id: 's2',
        universityId: 'u1',
        departmentId: 'd1',
        semester: 1,
        subject: 'Programming in C',
        description: 'Introduction to programming, control structures, arrays, pointers.',
    },
];

export const questionPapers = [
    {
        id: 'q1',
        universityId: 'u1',
        departmentId: 'd1',
        semester: 1,
        subject: 'Programming in C',
        year: 2023,
        pdfUrl: 'https://example.com/q1.pdf',
    },
    {
        id: 'q2',
        universityId: 'u1',
        departmentId: 'd1',
        semester: 1,
        subject: 'Engineering Mathematics I',
        year: 2022,
        pdfUrl: 'https://example.com/q2.pdf',
    },
];

export const mockBooks = [
    {
        id: 'b1',
        title: 'Modern Operating Systems',
        author: 'Andrew S. Tanenbaum',
        price: 450,
        sellerCollege: 'College of Engineering Trivandrum (CET)',
        sellerId: 'u1',
        sellerName: 'John Doe',
        image: 'https://images-na.ssl-images-amazon.com/images/I/41-lS-XvCML._SX379_BO1,204,203,200_.jpg',
        description: 'Good condition, slightly used.',
    },
];
