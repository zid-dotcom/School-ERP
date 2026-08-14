// Initial Seed Data for Green Valley Public School (GVPS)

export const INITIAL_TEACHERS = [
  { id: "T001", name: "Priya Menon", email: "p.menon@gvps.edu.in", phone: "+91 98123 45678", subject: "Mathematics", department: "Science & Math", experience: "10 Years", joiningDate: "2016-06-15", status: "Active", classesAssigned: ["8-A", "9-B"] },
  { id: "T002", name: "Dr. Anil Kumar", email: "principal@gvps.edu.in", phone: "+91 98765 00001", subject: "Physics", department: "Science", experience: "22 Years", joiningDate: "2004-04-01", status: "Active", classesAssigned: ["11-A", "12-A"] },
  { id: "T003", name: "Vikramaditya Das", email: "v.das@gvps.edu.in", phone: "+91 98234 56789", subject: "Computer Science", department: "IT & Robotics", experience: "8 Years", joiningDate: "2018-07-01", status: "Active", classesAssigned: ["8-A", "10-A", "12-A"] },
  { id: "T004", name: "Sunita Sharma", email: "s.sharma@gvps.edu.in", phone: "+91 98345 67890", subject: "English Literature", department: "Languages", experience: "14 Years", joiningDate: "2012-05-10", status: "Active", classesAssigned: ["7-B", "8-A", "9-A"] },
  { id: "T005", name: "Rajesh Iyer", email: "r.iyer@gvps.edu.in", phone: "+91 98456 78901", subject: "Chemistry", department: "Science", experience: "11 Years", joiningDate: "2015-08-20", status: "Active", classesAssigned: ["11-B", "12-B"] },
  { id: "T006", name: "Meenakshi Sundaram", email: "m.sundaram@gvps.edu.in", phone: "+91 98567 89012", subject: "Social Studies", department: "Humanities", experience: "9 Years", joiningDate: "2017-04-12", status: "Active", classesAssigned: ["6-A", "8-B"] },
  { id: "T007", name: "Gurpreet Singh", email: "g.singh@gvps.edu.in", phone: "+91 98678 90123", subject: "Physical Education", department: "Sports", experience: "7 Years", joiningDate: "2019-03-01", status: "Active", classesAssigned: ["All Classes"] },
  { id: "T008", name: "Kavita Rao", email: "k.rao@gvps.edu.in", phone: "+91 98789 01234", subject: "Hindi Literature", department: "Languages", experience: "15 Years", joiningDate: "2011-09-01", status: "Active", classesAssigned: ["6-B", "7-A", "8-A"] },
  { id: "T009", name: "Amitabh Banerjee", email: "a.banerjee@gvps.edu.in", phone: "+91 98890 12345", subject: "Biology", department: "Science", experience: "13 Years", joiningDate: "2013-11-15", status: "Active", classesAssigned: ["9-A", "10-B", "11-A"] },
  { id: "T010", name: "Shalini Kapoor", email: "s.kapoor@gvps.edu.in", phone: "+91 98901 23456", subject: "Fine Arts & Music", department: "Arts", experience: "6 Years", joiningDate: "2020-02-01", status: "Active", classesAssigned: ["Primary & Middle"] }
];

export const INITIAL_CLASSES = [
  { id: "C5A", className: "Class 5", section: "A", classTeacher: "Shalini Kapoor", studentCount: 38, roomNo: "Room 101", subjects: ["English", "Hindi", "Mathematics", "EVS", "Computer"] },
  { id: "C6A", className: "Class 6", section: "A", classTeacher: "Meenakshi Sundaram", studentCount: 40, roomNo: "Room 104", subjects: ["English", "Hindi", "Mathematics", "Science", "Social Studies"] },
  { id: "C7A", className: "Class 7", section: "A", classTeacher: "Kavita Rao", studentCount: 41, roomNo: "Room 201", subjects: ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Computer"] },
  { id: "C8A", className: "Class 8", section: "A", classTeacher: "Priya Menon", studentCount: 42, roomNo: "Room 204", subjects: ["Mathematics", "Science", "English", "Social Studies", "Hindi", "Computer Science"] },
  { id: "C8B", className: "Class 8", section: "B", classTeacher: "Sunita Sharma", studentCount: 39, roomNo: "Room 205", subjects: ["Mathematics", "Science", "English", "Social Studies", "Hindi", "Computer Science"] },
  { id: "C9A", className: "Class 9", section: "A", classTeacher: "Amitabh Banerjee", studentCount: 45, roomNo: "Room 301", subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Social Science"] },
  { id: "C10A", className: "Class 10", section: "A", classTeacher: "Vikramaditya Das", studentCount: 44, roomNo: "Room 305", subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Social Science"] },
  { id: "C11A", className: "Class 11", section: "A", classTeacher: "Rajesh Iyer", studentCount: 36, roomNo: "Room 401", subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "English"] }
];

// Helper to generate 32 realistic Indian student records
export const INITIAL_STUDENTS = [
  { id: "GV001", name: "Rahul Sharma", dob: "2012-05-14", gender: "Male", class: "8", section: "A", parentName: "Rajesh Sharma", phone: "+91 98765 43210", email: "rajesh.sharma@example.com", address: "124 Park Avenue, Green Enclave, New Delhi", admissionDate: "2020-04-01", transport: "Yes", busRoute: "Route 4 (Green Park)", status: "Active" },
  { id: "GV002", name: "Ananya Verma", dob: "2012-08-22", gender: "Female", class: "8", section: "A", parentName: "Sanjay Verma", phone: "+91 98765 43211", email: "sanjay.verma@example.com", address: "45 Vasundhara Enclave, Delhi", admissionDate: "2020-04-01", transport: "Yes", busRoute: "Route 2 (Mayur Vihar)", status: "Active" },
  { id: "GV003", name: "Aarav Patel", dob: "2012-01-10", gender: "Male", class: "8", section: "A", parentName: "Ketan Patel", phone: "+91 98765 43212", email: "ketan.patel@example.com", address: "B-12 South Extension, New Delhi", admissionDate: "2021-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV004", name: "Diya Gupta", dob: "2012-11-05", gender: "Female", class: "8", section: "A", parentName: "Manish Gupta", phone: "+91 98765 43213", email: "manish.gupta@example.com", address: "C-88 Lajpat Nagar, New Delhi", admissionDate: "2020-04-01", transport: "Yes", busRoute: "Route 1 (Lajpat Nagar)", status: "Active" },
  { id: "GV005", name: "Vihaan Singh", dob: "2012-03-30", gender: "Male", class: "8", section: "B", parentName: "Harpal Singh", phone: "+91 98765 43214", email: "harpal.singh@example.com", address: "78 Malviya Nagar, New Delhi", admissionDate: "2020-04-01", transport: "Yes", busRoute: "Route 4 (Green Park)", status: "Active" },
  { id: "GV006", name: "Sanya Malhotra", dob: "2012-07-19", gender: "Female", class: "8", section: "B", parentName: "Rakesh Malhotra", phone: "+91 98765 43215", email: "rakesh.m@example.com", address: "19 Greater Kailash II, New Delhi", admissionDate: "2021-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV007", name: "Ishaan Nair", dob: "2011-09-12", gender: "Male", class: "9", section: "A", parentName: "Gopalan Nair", phone: "+91 98765 43216", email: "g.nair@example.com", address: "D-14 Vasant Kunj, New Delhi", admissionDate: "2019-04-01", transport: "Yes", busRoute: "Route 6 (Vasant Kunj)", status: "Active" },
  { id: "GV008", name: "Myra Kapoor", dob: "2011-12-01", gender: "Female", class: "9", section: "A", parentName: "Vikram Kapoor", phone: "+91 98765 43217", email: "v.kapoor@example.com", address: "55 Defence Colony, New Delhi", admissionDate: "2019-04-01", transport: "Yes", busRoute: "Route 3 (Def Col)", status: "Active" },
  { id: "GV009", name: "Rohan Deshmukh", dob: "2010-04-18", gender: "Male", class: "10", section: "A", parentName: "Prakash Deshmukh", phone: "+91 98765 43218", email: "p.deshmukh@example.com", address: "102 Saket Sector 3, New Delhi", admissionDate: "2018-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV010", name: "Avani Reddy", dob: "2010-06-25", gender: "Female", class: "10", section: "A", parentName: "Srinivas Reddy", phone: "+91 98765 43219", email: "s.reddy@example.com", address: "89 Hauz Khas Enclave, New Delhi", admissionDate: "2018-04-01", transport: "Yes", busRoute: "Route 4 (Green Park)", status: "Active" },
  { id: "GV011", name: "Kabir Joshi", dob: "2009-02-14", gender: "Male", class: "11", section: "A", parentName: "Sunil Joshi", phone: "+91 98765 43220", email: "sunil.j@example.com", address: "34 Gulmohar Park, New Delhi", admissionDate: "2017-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV012", name: "Aditi Roy", dob: "2009-10-08", gender: "Female", class: "11", section: "A", parentName: "Subhash Roy", phone: "+91 98765 43221", email: "s.roy@example.com", address: "21 Chittaranjan Park, New Delhi", admissionDate: "2017-04-01", transport: "Yes", busRoute: "Route 5 (CR Park)", status: "Active" },
  { id: "GV013", name: "Pranav Saxena", dob: "2013-03-21", gender: "Male", class: "7", section: "A", parentName: "Alok Saxena", phone: "+91 98765 43222", email: "a.saxena@example.com", address: "14 Preet Vihar, Delhi", admissionDate: "2021-04-01", transport: "Yes", busRoute: "Route 2 (Mayur Vihar)", status: "Active" },
  { id: "GV014", name: "Tanvi Choudhury", dob: "2013-09-17", gender: "Female", class: "7", section: "A", parentName: "Bhaskar Choudhury", phone: "+91 98765 43223", email: "b.choudhury@example.com", address: "67 Janakpuri Block C, Delhi", admissionDate: "2021-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV015", name: "Arjun Bhatia", dob: "2014-01-04", gender: "Male", class: "6", section: "A", parentName: "Tarun Bhatia", phone: "+91 98765 43224", email: "t.bhatia@example.com", address: "90 Model Town, Delhi", admissionDate: "2022-04-01", transport: "Yes", busRoute: "Route 7 (North)", status: "Active" },
  { id: "GV016", name: "Kavya Menon", dob: "2014-06-11", gender: "Female", class: "6", section: "A", parentName: "Narayanan Menon", phone: "+91 98765 43225", email: "n.menon@example.com", address: "11 Vasant Vihar, New Delhi", admissionDate: "2022-04-01", transport: "Yes", busRoute: "Route 6 (Vasant Kunj)", status: "Active" },
  { id: "GV017", name: "Yashvardhan Agarwal", dob: "2015-05-29", gender: "Male", class: "5", section: "A", parentName: "Gaurav Agarwal", phone: "+91 98765 43226", email: "g.agarwal@example.com", address: "43 Pitampura, Delhi", admissionDate: "2023-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV018", name: "Riya Sen", dob: "2015-11-14", gender: "Female", class: "5", section: "A", parentName: "Joydeb Sen", phone: "+91 98765 43227", email: "j.sen@example.com", address: "88 Kalkaji, New Delhi", admissionDate: "2023-04-01", transport: "Yes", busRoute: "Route 5 (CR Park)", status: "Active" },
  { id: "GV019", name: "Dhruv Pillai", dob: "2012-04-09", gender: "Male", class: "8", section: "A", parentName: "Venugopal Pillai", phone: "+91 98765 43228", email: "v.pillai@example.com", address: "30 Andrews Ganj, New Delhi", admissionDate: "2020-04-01", transport: "Yes", busRoute: "Route 1 (Lajpat Nagar)", status: "Active" },
  { id: "GV020", name: "Tara Mehra", dob: "2012-10-28", gender: "Female", class: "8", section: "B", parentName: "Kunal Mehra", phone: "+91 98765 43229", email: "k.mehra@example.com", address: "72 Panchsheel Park, New Delhi", admissionDate: "2020-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV021", name: "Madhav Kulkarni", dob: "2011-01-15", gender: "Male", class: "9", section: "A", parentName: "Anant Kulkarni", phone: "+91 98765 43230", email: "a.kulkarni@example.com", address: "15 East of Kailash, New Delhi", admissionDate: "2019-04-01", transport: "Yes", busRoute: "Route 3 (Def Col)", status: "Active" },
  { id: "GV022", name: "Nisha Singhania", dob: "2011-07-04", gender: "Female", class: "9", section: "A", parentName: "Pawan Singhania", phone: "+91 98765 43231", email: "p.singhania@example.com", address: "99 Friends Colony, New Delhi", admissionDate: "2019-04-01", transport: "Yes", busRoute: "Route 3 (Def Col)", status: "Active" },
  { id: "GV023", name: "Devansh Tripathi", dob: "2010-09-30", gender: "Male", class: "10", section: "A", parentName: "Raman Tripathi", phone: "+91 98765 43232", email: "r.tripathi@example.com", address: "64 Mayur Vihar Phase I, Delhi", admissionDate: "2018-04-01", transport: "Yes", busRoute: "Route 2 (Mayur Vihar)", status: "Active" },
  { id: "GV024", name: "Shreya Ghoshal", dob: "2010-03-12", gender: "Female", class: "10", section: "A", parentName: "Biswajit Ghoshal", phone: "+91 98765 43233", email: "b.ghoshal@example.com", address: "28 Safdarjung Enclave, New Delhi", admissionDate: "2018-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV025", name: "Samarth Gill", dob: "2009-08-19", gender: "Male", class: "11", section: "A", parentName: "Jaswinder Gill", phone: "+91 98765 43234", email: "j.gill@example.com", address: "50 Punjabi Bagh, Delhi", admissionDate: "2017-04-01", transport: "Yes", busRoute: "Route 7 (North)", status: "Active" },
  { id: "GV026", name: "Kriti Sanon", dob: "2009-12-24", gender: "Female", class: "11", section: "A", parentName: "Rahul Sanon", phone: "+91 98765 43235", email: "r.sanon@example.com", address: "16 Green Park Extension, New Delhi", admissionDate: "2017-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV027", name: "Chirag Dhawan", dob: "2013-05-02", gender: "Male", class: "7", section: "A", parentName: "Rajeev Dhawan", phone: "+91 98765 43236", email: "r.dhawan@example.com", address: "81 Anand Niketan, New Delhi", admissionDate: "2021-04-01", transport: "Yes", busRoute: "Route 6 (Vasant Kunj)", status: "Active" },
  { id: "GV028", name: "Isha Dutt", dob: "2013-10-14", gender: "Female", class: "7", section: "A", parentName: "Sanjay Dutt", phone: "+91 98765 43237", email: "s.dutt@example.com", address: "37 Nizamuddin East, New Delhi", admissionDate: "2021-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV029", name: "Tushar Panday", dob: "2014-02-18", gender: "Male", class: "6", section: "A", parentName: "Mahesh Panday", phone: "+91 98765 43238", email: "m.panday@example.com", address: "52 South Extension II, New Delhi", admissionDate: "2022-04-01", transport: "Yes", busRoute: "Route 1 (Lajpat Nagar)", status: "Active" },
  { id: "GV030", name: "Vedika Mathur", dob: "2014-07-07", gender: "Female", class: "6", section: "A", parentName: "Deepak Mathur", phone: "+91 98765 43239", email: "d.mathur@example.com", address: "18 RK Puram Sector 4, New Delhi", admissionDate: "2022-04-01", transport: "Yes", busRoute: "Route 6 (Vasant Kunj)", status: "Active" },
  { id: "GV031", name: "Aryan Bose", dob: "2012-06-03", gender: "Male", class: "8", section: "A", parentName: "Siddharth Bose", phone: "+91 98765 43240", email: "s.bose@example.com", address: "73 Greater Kailash I, New Delhi", admissionDate: "2020-04-01", transport: "No", busRoute: "N/A", status: "Active" },
  { id: "GV032", name: "Siddharth Gautam", dob: "2012-09-29", gender: "Male", class: "8", section: "B", parentName: "Vikrant Gautam", phone: "+91 98765 43241", email: "v.gautam@example.com", address: "91 Sarita Vihar, New Delhi", admissionDate: "2020-04-01", transport: "Yes", busRoute: "Route 5 (CR Park)", status: "Active" }
];

export const INITIAL_FEE_STRUCTURES = [
  {
    id: "FS-2026-CLASS8",
    academicYear: "2026-27",
    class: "8",
    fees: [
      { feeType: "Tuition Fee", amount: 25000, frequency: "Quarterly" },
      { feeType: "Transport Fee", amount: 8000, frequency: "Quarterly" },
      { feeType: "Lab Fee", amount: 2000, frequency: "Yearly" },
      { feeType: "Exam Fee", amount: 1500, frequency: "Yearly" },
      { feeType: "Activity Fee", amount: 1000, frequency: "Yearly" }
    ]
  },
  {
    id: "FS-2026-CLASS9",
    academicYear: "2026-27",
    class: "9",
    fees: [
      { feeType: "Tuition Fee", amount: 28000, frequency: "Quarterly" },
      { feeType: "Transport Fee", amount: 8500, frequency: "Quarterly" },
      { feeType: "Lab Fee", amount: 3500, frequency: "Yearly" },
      { feeType: "Exam Fee", amount: 2000, frequency: "Yearly" },
      { feeType: "Activity Fee", amount: 1500, frequency: "Yearly" }
    ]
  },
  {
    id: "FS-2026-CLASS10",
    academicYear: "2026-27",
    class: "10",
    fees: [
      { feeType: "Tuition Fee", amount: 30000, frequency: "Quarterly" },
      { feeType: "Transport Fee", amount: 8500, frequency: "Quarterly" },
      { feeType: "Lab Fee", amount: 4000, frequency: "Yearly" },
      { feeType: "Exam Fee", amount: 2500, frequency: "Yearly" },
      { feeType: "Activity Fee", amount: 1500, frequency: "Yearly" }
    ]
  },
  {
    id: "FS-2026-CLASS11",
    academicYear: "2026-27",
    class: "11",
    fees: [
      { feeType: "Tuition Fee", amount: 35000, frequency: "Quarterly" },
      { feeType: "Transport Fee", amount: 9000, frequency: "Quarterly" },
      { feeType: "Lab Fee", amount: 5000, frequency: "Yearly" },
      { feeType: "Exam Fee", amount: 2500, frequency: "Yearly" },
      { feeType: "Library Fee", amount: 2000, frequency: "Yearly" }
    ]
  }
];

// Helper to calculate initial fee records for students
export const generateInitialStudentFees = () => {
  return INITIAL_STUDENTS.map((student, idx) => {
    let baseTuition = 25000;
    let transport = student.transport === "Yes" ? 8000 : 0;
    let lab = 2000;
    let exam = 1500;
    let activity = 1000;
    if (student.class === "9") { baseTuition = 28000; lab = 3500; exam = 2000; }
    if (student.class === "10") { baseTuition = 30000; lab = 4000; exam = 2500; }
    if (student.class === "11") { baseTuition = 35000; lab = 5000; exam = 2500; }

    const totalFee = baseTuition + transport + lab + exam + activity;
    // Vary discount and paid amount to show diverse statuses (Paid, Pending, Overdue, Partially Paid)
    let discount = (idx % 4 === 0) ? 2500 : (idx % 7 === 0 ? 5000 : 0);
    let lateFee = (idx % 5 === 2) ? 500 : 0;
    const netFee = totalFee - discount + lateFee;

    let paidAmount = 0;
    if (idx % 3 === 0) {
      paidAmount = netFee; // Fully Paid
    } else if (idx % 3 === 1) {
      paidAmount = Math.round((netFee * 0.55) / 100) * 100; // Partially Paid
    } else {
      paidAmount = idx % 2 === 0 ? 10000 : 0; // Overdue / Pending
    }

    const outstanding = Math.max(0, netFee - paidAmount);
    let status = "Pending";
    if (outstanding === 0) status = "Paid";
    else if (paidAmount > 0) status = "Partially Paid";
    else if (lateFee > 0) status = "Overdue";

    return {
      studentId: student.id,
      studentName: student.name,
      class: `${student.class}-${student.section}`,
      academicYear: "2026-27",
      totalFee,
      discount,
      lateFee,
      netFee,
      paidAmount,
      outstanding,
      status,
      feeBreakdown: [
        { type: "Tuition Fee", total: baseTuition, paid: Math.min(baseTuition, paidAmount), pending: Math.max(0, baseTuition - paidAmount), dueDate: "2026-04-10", status: paidAmount >= baseTuition ? "Paid" : "Partially Paid" },
        { type: "Transport Fee", total: transport, paid: Math.min(transport, Math.max(0, paidAmount - baseTuition)), pending: Math.max(0, transport - Math.max(0, paidAmount - baseTuition)), dueDate: "2026-07-10", status: transport === 0 ? "N/A" : (paidAmount >= baseTuition + transport ? "Paid" : "Pending") },
        { type: "Lab Fee", total: lab, paid: Math.min(lab, Math.max(0, paidAmount - baseTuition - transport)), pending: Math.max(0, lab - Math.max(0, paidAmount - baseTuition - transport)), dueDate: "2026-10-10", status: "Pending" },
        { type: "Exam Fee", total: exam, paid: 0, pending: exam, dueDate: "2026-10-10", status: "Pending" },
        { type: "Activity Fee", total: activity, paid: 0, pending: activity, dueDate: "2027-01-10", status: "Pending" }
      ],
      installments: [
        { id: `INST-${student.id}-1`, term: "Term 1 (Apr - Jun)", dueDate: "2026-04-10", amount: Math.round(netFee * 0.3), paid: Math.min(Math.round(netFee * 0.3), paidAmount), status: paidAmount >= Math.round(netFee * 0.3) ? "Paid" : "Partially Paid", lateFee: 0 },
        { id: `INST-${student.id}-2`, term: "Term 2 (Jul - Sep)", dueDate: "2026-07-10", amount: Math.round(netFee * 0.3), paid: Math.max(0, Math.min(Math.round(netFee * 0.3), paidAmount - Math.round(netFee * 0.3))), status: paidAmount >= Math.round(netFee * 0.6) ? "Paid" : "Pending", lateFee: 0 },
        { id: `INST-${student.id}-3`, term: "Term 3 (Oct - Dec)", dueDate: "2026-10-10", amount: Math.round(netFee * 0.2), paid: 0, status: "Pending", lateFee: 0 },
        { id: `INST-${student.id}-4`, term: "Term 4 (Jan - Mar)", dueDate: "2027-01-10", amount: netFee - Math.round(netFee * 0.8), paid: 0, status: "Pending", lateFee: 0 }
      ]
    };
  });
};

export const INITIAL_PAYMENTS = [
  { receiptNo: "GVPS-REC-2026-00045", studentId: "GV001", studentName: "Rahul Sharma", class: "Class 8-A", feeType: "Tuition & Transport Fee", amount: 10000, paymentMethod: "UPI", date: "2026-07-08", transactionId: "TXN987214530", remainingBalance: 15500, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00044", studentId: "GV001", studentName: "Rahul Sharma", class: "Class 8-A", feeType: "Admission & Tuition Fee", amount: 10000, paymentMethod: "Net Banking", date: "2026-04-05", transactionId: "TXN123489012", remainingBalance: 25500, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00043", studentId: "GV002", studentName: "Ananya Verma", class: "Class 8-A", feeType: "Tuition Fee Q1 & Q2", amount: 18500, paymentMethod: "Credit Card", date: "2026-07-12", transactionId: "TXN445566778", remainingBalance: 14500, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00042", studentId: "GV003", studentName: "Aarav Patel", class: "Class 8-A", feeType: "Annual Fee Complete", amount: 29500, paymentMethod: "UPI", date: "2026-04-10", transactionId: "TXN998877665", remainingBalance: 0, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00041", studentId: "GV004", studentName: "Diya Gupta", class: "Class 8-A", feeType: "Tuition Fee Q1", amount: 12000, paymentMethod: "Cash", date: "2026-04-11", transactionId: "CASH-8812", remainingBalance: 24500, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00040", studentId: "GV007", studentName: "Ishaan Nair", class: "Class 9-A", feeType: "Tuition & Lab Fee", amount: 20000, paymentMethod: "Net Banking", date: "2026-07-02", transactionId: "TXN554433221", remainingBalance: 23000, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00039", studentId: "GV009", studentName: "Rohan Deshmukh", class: "Class 10-A", feeType: "Full Annual Fee", amount: 38000, paymentMethod: "Debit Card", date: "2026-04-02", transactionId: "TXN667788990", remainingBalance: 0, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00038", studentId: "GV011", studentName: "Kabir Joshi", class: "Class 11-A", feeType: "Tuition & Lab Fee", amount: 22000, paymentMethod: "UPI", date: "2026-07-15", transactionId: "TXN332211445", remainingBalance: 22500, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00037", studentId: "GV012", studentName: "Aditi Roy", class: "Class 11-A", feeType: "Tuition Fee Q1", amount: 15000, paymentMethod: "Net Banking", date: "2026-04-09", transactionId: "TXN778899112", remainingBalance: 33500, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00036", studentId: "GV015", studentName: "Arjun Bhatia", class: "Class 6-A", feeType: "Term 1 Fee", amount: 11000, paymentMethod: "UPI", date: "2026-04-14", transactionId: "TXN112233445", remainingBalance: 16000, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00035", studentId: "GV018", studentName: "Riya Sen", class: "Class 5-A", feeType: "Full Annual Fee", amount: 24500, paymentMethod: "UPI", date: "2026-04-03", transactionId: "TXN990011223", remainingBalance: 0, status: "Success" },
  { receiptNo: "GVPS-REC-2026-00034", studentId: "GV021", studentName: "Madhav Kulkarni", class: "Class 9-A", feeType: "Tuition Fee Q1 & Q2", amount: 21000, paymentMethod: "Cash", date: "2026-07-05", transactionId: "CASH-9914", remainingBalance: 20500, status: "Success" }
];

export const INITIAL_ADMISSIONS = [
  { appNo: "GVPS-2026-00125", studentName: "Devansh Gupta", dob: "2014-08-20", gender: "Male", parentName: "Sanjay Gupta", phone: "+91 99112 23344", email: "sanjay.gupta@example.com", address: "B-42, Sector 15, Noida", previousSchool: "St. Xavier's School", applyingClass: "Class 6", submittedDate: "2026-08-10", status: "Under Review" },
  { appNo: "GVPS-2026-00124", studentName: "Prisha Sharma", dob: "2015-02-11", gender: "Female", parentName: "Vikas Sharma", phone: "+91 99223 34455", email: "vikas.s@example.com", address: "12 Sector 62, Gurgaon", previousSchool: "Delhi Public School", applyingClass: "Class 5", submittedDate: "2026-08-08", status: "Approved" },
  { appNo: "GVPS-2026-00123", studentName: "Reyansh Mehta", dob: "2012-11-29", gender: "Male", parentName: "Amit Mehta", phone: "+91 99334 45566", email: "amit.m@example.com", address: "78 Greater Kailash, New Delhi", previousSchool: "Modern School Barakhamba", applyingClass: "Class 8", submittedDate: "2026-08-05", status: "Approved" },
  { appNo: "GVPS-2026-00122", studentName: "Shanaya Roy", dob: "2011-04-16", gender: "Female", parentName: "Prosenjit Roy", phone: "+91 99445 56677", email: "p.roy@example.com", address: "44 CR Park, New Delhi", previousSchool: "Apeejay School", applyingClass: "Class 9", submittedDate: "2026-08-01", status: "Pending Interview" }
];

export const INITIAL_NOTICES = [
  { id: "N001", title: "Annual Sports Meet 2026 Registration Open", description: "All students from Class 5 to 12 can participate in track & field, basketball, and badminton events. Register with your physical education teacher by Aug 25.", date: "2026-08-12", audience: "All", priority: "High" },
  { id: "N002", title: "Mid-Term Examination Schedule Announced", description: "The datesheet for Mid-Term Exams starting September 10 has been published on the student portal. Admit cards will be issued from Sep 01.", date: "2026-08-10", audience: "Students", priority: "High" },
  { id: "N003", title: "Parent-Teacher Meeting (PTM) for Term 1", description: "PTM will be conducted on Saturday, August 30 between 09:00 AM and 01:00 PM. Parents are requested to adhere to their designated time slots.", date: "2026-08-08", audience: "Parents", priority: "Medium" },
  { id: "N004", title: "Faculty Workshop on STEM & AI Integration", description: "All secondary & senior secondary teachers are invited for a 2-day workshop on modern pedagogy and AI learning tools on Aug 22-23.", date: "2026-08-05", audience: "Teachers", priority: "Medium" },
  { id: "N005", title: "Independence Day Celebration Guidelines", description: "School will celebrate 80th Independence Day on August 15. Flag hoisting at 08:30 AM followed by cultural programs.", date: "2026-08-02", audience: "All", priority: "High" }
];

export const INITIAL_EVENTS = [
  {
    id: "E001",
    title: "Inter-School Science & Technology Fair 2026",
    date: "2026-09-15",
    time: "09:00 AM - 04:00 PM",
    location: "Main Auditorium & STEM Complex",
    category: "Academic",
    description: "Over 40 leading schools participating in robotics demonstrations, eco-innovations, and AI project exhibitions.",
    image: "https://images.unsplash.com/photo-1564069114553-742430f69a05?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "E002",
    title: "Annual Cultural Fest — 'Tarang 2026'",
    date: "2026-10-24",
    time: "10:00 AM - 06:00 PM",
    location: "Open Air Amphitheatre",
    category: "Cultural",
    description: "A grand celebration of music, classical & contemporary dance, theatrical plays, and art competitions.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "E003",
    title: "CBSE Regional Basketball Championship",
    date: "2026-11-05",
    time: "08:30 AM - 05:00 PM",
    location: "GVPS Sports Complex",
    category: "Sports",
    description: "Green Valley Public School hosting the regional under-17 girls and boys basketball tournament.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "E004",
    title: "Founder's Day & Excellence Awards",
    date: "2026-12-18",
    time: "05:00 PM - 08:30 PM",
    location: "Dr. APJ Abdul Kalam Auditorium",
    category: "Ceremony",
    description: "Honoring academic toppers, sports champions, and distinguished alumni. Chief Guest: Dr. K. Sivan.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
  }
];

export const INITIAL_NEWS = [
  {
    id: "NW001",
    title: "GVPS Wins National CBSE Robotics Championship 2026",
    date: "2026-08-01",
    category: "Achievements",
    summary: "Our Senior Robotics Team secured 1st position among 200+ participating schools nationwide with their AI-powered agricultural drone.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    content: "Green Valley Public School students have brought laurels to the institution by winning the 1st prize at the National CBSE Robotics Championship held in Bengaluru. The team developed an autonomous agricultural drone capable of soil nutrient testing and crop yield prediction."
  },
  {
    id: "NW002",
    title: "100% Pass Percentage in CBSE Class 10 & 12 Board Exams",
    date: "2026-05-20",
    category: "Academics",
    summary: "Over 45% students scored above 90% aggregate marks in Class 12 Boards. School topper Anubhav Jain secured 98.6%.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    content: "Green Valley Public School continues its tradition of academic supremacy with outstanding CBSE Board results. 15 students scored a perfect 100 in Mathematics and Computer Science."
  },
  {
    id: "NW003",
    title: "Inauguration of State-of-the-Art AI & STEM Innovation Lab",
    date: "2026-04-15",
    category: "Infrastructure",
    summary: "New lab equipped with 3D printers, IoT kits, VR equipment, and advanced robotics modules to foster experiential learning.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    content: "GVPS inaugurates its high-tech STEM Innovation Lab designed to train students in 3D modeling, coding, AI algorithm development, and IoT smart devices."
  }
];

export const INITIAL_GALLERY = [
  { id: 1, title: "Modern Campus Aerial View", category: "Campus", image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Hi-Tech Computer Science Lab", category: "Science", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Annual Day Dance Performance", category: "Cultural", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Inter-House Football Final", category: "Sports", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "Chemistry Experiment Session", category: "Science", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Central Digital Library", category: "Campus", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80" },
  { id: 7, title: "Swimming Championship 2026", category: "Sports", image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80" },
  { id: 8, title: "Students Group Project", category: "Students", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" },
  { id: 9, title: "Robotics Workshop", category: "Events", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" },
  { id: 10, title: "Indoor Sports Arena", category: "Campus", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80" },
  { id: 11, title: "Art & Craft Exhibition", category: "Cultural", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80" },
  { id: 12, title: "Primary Kids Learning Corner", category: "Students", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80" }
];

export const INITIAL_ATTENDANCE = {
  "2026-08-14": {
    "8-A": {
      "GV001": "Present", "GV002": "Present", "GV003": "Absent", "GV004": "Present",
      "GV019": "Late", "GV031": "Present"
    }
  }
};

export const INITIAL_MARKS = [
  { studentId: "GV001", studentName: "Rahul Sharma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "Mathematics", maxMarks: 100, obtainedMarks: 92, grade: "A1" },
  { studentId: "GV001", studentName: "Rahul Sharma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "Science", maxMarks: 100, obtainedMarks: 88, grade: "A2" },
  { studentId: "GV001", studentName: "Rahul Sharma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "English", maxMarks: 100, obtainedMarks: 95, grade: "A1" },
  { studentId: "GV001", studentName: "Rahul Sharma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "Social Studies", maxMarks: 100, obtainedMarks: 85, grade: "A2" },
  { studentId: "GV001", studentName: "Rahul Sharma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "Computer Science", maxMarks: 100, obtainedMarks: 98, grade: "A1" },
  { studentId: "GV002", studentName: "Ananya Verma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "Mathematics", maxMarks: 100, obtainedMarks: 96, grade: "A1" },
  { studentId: "GV002", studentName: "Ananya Verma", class: "8-A", exam: "Mid-Term Exam 2026", subject: "Science", maxMarks: 100, obtainedMarks: 94, grade: "A1" }
];

export const DEMO_USERS = [
  { username: "admin", password: "admin123", role: "Admin", name: "Dr. Anil Kumar", title: "Principal & School Admin", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
  { username: "teacher", password: "teacher123", role: "Teacher", name: "Priya Menon", teacherId: "T001", assignedClass: "8-A", subject: "Mathematics", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" },
  { username: "parent", password: "parent123", role: "Parent", name: "Rajesh Sharma", studentId: "GV001", studentName: "Rahul Sharma", class: "8-A", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
  { username: "student", password: "student123", role: "Student", name: "Rahul Sharma", studentId: "GV001", class: "8-A", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80" }
];
