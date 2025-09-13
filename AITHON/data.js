// Data for the campus information system

const academicSchedules = [
    { day: "Monday", classes: ["Math 101 - 9:00 AM", "Physics 201 - 11:00 AM", "History 101 - 2:00 PM"] },
    { day: "Tuesday", classes: ["Chemistry 101 - 10:00 AM", "English 201 - 1:00 PM"] },
    { day: "Wednesday", classes: ["Math 101 - 9:00 AM", "Computer Science 101 - 11:00 AM"] },
    { day: "Thursday", classes: ["Physics 201 - 10:00 AM", "Art 101 - 1:00 PM"] },
    { day: "Friday", classes: ["History 101 - 9:00 AM", "Chemistry 101 - 11:00 AM"] }
];

const facilityTimings = {
    "Library": "8:00 AM - 10:00 PM",
    "Dining Hall": "7:00 AM - 8:00 PM",
    "Gym": "6:00 AM - 9:00 PM",
    "Student Center": "8:00 AM - 11:00 PM"
};

const campusEvents = [
    { date: "2024-06-15", event: "Spring Festival" },
    { date: "2024-07-01", event: "Guest Lecture: AI in Education" },
    { date: "2024-07-20", event: "Career Fair" }
];

const commonQueries = {
    "dining": "The Dining Hall is open from 7:00 AM to 8:00 PM. It offers breakfast, lunch, and dinner with various cuisines.",
    "library": "The Library is open from 8:00 AM to 10:00 PM. It has a vast collection of books, journals, and digital resources.",
    "administrative": "For administrative procedures, please visit the Student Services Center located in Building A, open from 9:00 AM to 5:00 PM."
};
