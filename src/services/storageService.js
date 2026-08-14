import {
  INITIAL_STUDENTS,
  INITIAL_TEACHERS,
  INITIAL_CLASSES,
  INITIAL_FEE_STRUCTURES,
  generateInitialStudentFees,
  INITIAL_PAYMENTS,
  INITIAL_ADMISSIONS,
  INITIAL_NOTICES,
  INITIAL_EVENTS,
  INITIAL_NEWS,
  INITIAL_GALLERY,
  INITIAL_ATTENDANCE,
  INITIAL_MARKS,
  DEMO_USERS
} from "../data/initialData";

const KEYS = {
  STUDENTS: "gvps_students",
  TEACHERS: "gvps_teachers",
  CLASSES: "gvps_classes",
  FEE_STRUCTURES: "gvps_fee_structures",
  STUDENT_FEES: "gvps_student_fees",
  PAYMENTS: "gvps_payments",
  ADMISSIONS: "gvps_admissions",
  NOTICES: "gvps_notices",
  EVENTS: "gvps_events",
  NEWS: "gvps_news",
  GALLERY: "gvps_gallery",
  ATTENDANCE: "gvps_attendance",
  MARKS: "gvps_marks",
  CONTACT_MESSAGES: "gvps_contact_messages",
  AUTH_USER: "gvps_auth_user"
};

// Initialize localStorage with dummy data if not present
export const initializeStorage = () => {
  if (!localStorage.getItem(KEYS.STUDENTS)) {
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENTS));
  }
  if (!localStorage.getItem(KEYS.TEACHERS)) {
    localStorage.setItem(KEYS.TEACHERS, JSON.stringify(INITIAL_TEACHERS));
  }
  if (!localStorage.getItem(KEYS.CLASSES)) {
    localStorage.setItem(KEYS.CLASSES, JSON.stringify(INITIAL_CLASSES));
  }
  if (!localStorage.getItem(KEYS.FEE_STRUCTURES)) {
    localStorage.setItem(KEYS.FEE_STRUCTURES, JSON.stringify(INITIAL_FEE_STRUCTURES));
  }
  if (!localStorage.getItem(KEYS.STUDENT_FEES)) {
    localStorage.setItem(KEYS.STUDENT_FEES, JSON.stringify(generateInitialStudentFees()));
  }
  if (!localStorage.getItem(KEYS.PAYMENTS)) {
    localStorage.setItem(KEYS.PAYMENTS, JSON.stringify(INITIAL_PAYMENTS));
  }
  if (!localStorage.getItem(KEYS.ADMISSIONS)) {
    localStorage.setItem(KEYS.ADMISSIONS, JSON.stringify(INITIAL_ADMISSIONS));
  }
  if (!localStorage.getItem(KEYS.NOTICES)) {
    localStorage.setItem(KEYS.NOTICES, JSON.stringify(INITIAL_NOTICES));
  }
  if (!localStorage.getItem(KEYS.EVENTS)) {
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
  }
  if (!localStorage.getItem(KEYS.NEWS)) {
    localStorage.setItem(KEYS.NEWS, JSON.stringify(INITIAL_NEWS));
  }
  if (!localStorage.getItem(KEYS.GALLERY)) {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
  }
  if (!localStorage.getItem(KEYS.ATTENDANCE)) {
    localStorage.setItem(KEYS.ATTENDANCE, JSON.stringify(INITIAL_ATTENDANCE));
  }
  if (!localStorage.getItem(KEYS.MARKS)) {
    localStorage.setItem(KEYS.MARKS, JSON.stringify(INITIAL_MARKS));
  }
  if (!localStorage.getItem(KEYS.CONTACT_MESSAGES)) {
    localStorage.setItem(KEYS.CONTACT_MESSAGES, JSON.stringify([]));
  }
};

// General JSON getter & setter helpers
const getItem = (key, defaultVal = []) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultVal;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage`, e);
    return defaultVal;
  }
};

const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving ${key} to localStorage`, e);
  }
};

// ---- STUDENTS ----
export const getStudents = () => getItem(KEYS.STUDENTS, INITIAL_STUDENTS);

export const saveStudent = (studentData) => {
  const students = getStudents();
  let updated;
  if (studentData.id && students.some(s => s.id === studentData.id)) {
    updated = students.map(s => s.id === studentData.id ? { ...s, ...studentData } : s);
  } else {
    // Generate new student ID GV033...
    const count = students.length + 1;
    const newId = `GV${String(count).padStart(3, '0')}`;
    const newStudent = { ...studentData, id: newId, status: "Active" };
    updated = [newStudent, ...students];

    // Initialize student fee record for new student
    const studentFees = getStudentFees();
    const baseTuition = 25000;
    const transport = newStudent.transport === "Yes" ? 8000 : 0;
    const totalFee = baseTuition + transport + 2000 + 1500 + 1000;
    const newFeeRecord = {
      studentId: newId,
      studentName: newStudent.name,
      class: `${newStudent.class}-${newStudent.section}`,
      academicYear: "2026-27",
      totalFee,
      discount: 0,
      lateFee: 0,
      netFee: totalFee,
      paidAmount: 0,
      outstanding: totalFee,
      status: "Pending",
      feeBreakdown: [
        { type: "Tuition Fee", total: baseTuition, paid: 0, pending: baseTuition, dueDate: "2026-04-10", status: "Pending" },
        { type: "Transport Fee", total: transport, paid: 0, pending: transport, dueDate: "2026-07-10", status: transport > 0 ? "Pending" : "N/A" },
        { type: "Lab Fee", total: 2000, paid: 0, pending: 2000, dueDate: "2026-10-10", status: "Pending" },
        { type: "Exam Fee", total: 1500, paid: 0, pending: 1500, dueDate: "2026-10-10", status: "Pending" },
        { type: "Activity Fee", total: 1000, paid: 0, pending: 1000, dueDate: "2027-01-10", status: "Pending" }
      ],
      installments: [
        { id: `INST-${newId}-1`, term: "Term 1", dueDate: "2026-04-10", amount: Math.round(totalFee * 0.3), paid: 0, status: "Pending", lateFee: 0 },
        { id: `INST-${newId}-2`, term: "Term 2", dueDate: "2026-07-10", amount: Math.round(totalFee * 0.3), paid: 0, status: "Pending", lateFee: 0 },
        { id: `INST-${newId}-3`, term: "Term 3", dueDate: "2026-10-10", amount: Math.round(totalFee * 0.2), paid: 0, status: "Pending", lateFee: 0 },
        { id: `INST-${newId}-4`, term: "Term 4", dueDate: "2027-01-10", amount: totalFee - Math.round(totalFee * 0.8), paid: 0, status: "Pending", lateFee: 0 }
      ]
    };
    setItem(KEYS.STUDENT_FEES, [newFeeRecord, ...studentFees]);
  }
  setItem(KEYS.STUDENTS, updated);
  return updated;
};

export const deleteStudent = (studentId) => {
  const students = getStudents().filter(s => s.id !== studentId);
  setItem(KEYS.STUDENTS, students);
  return students;
};

// ---- TEACHERS ----
export const getTeachers = () => getItem(KEYS.TEACHERS, INITIAL_TEACHERS);

export const saveTeacher = (teacherData) => {
  const teachers = getTeachers();
  let updated;
  if (teacherData.id && teachers.some(t => t.id === teacherData.id)) {
    updated = teachers.map(t => t.id === teacherData.id ? { ...t, ...teacherData } : t);
  } else {
    const count = teachers.length + 1;
    const newId = `T${String(count).padStart(3, '0')}`;
    updated = [{ ...teacherData, id: newId, status: "Active" }, ...teachers];
  }
  setItem(KEYS.TEACHERS, updated);
  return updated;
};

export const deleteTeacher = (teacherId) => {
  const teachers = getTeachers().filter(t => t.id !== teacherId);
  setItem(KEYS.TEACHERS, teachers);
  return teachers;
};

// ---- CLASSES ----
export const getClasses = () => getItem(KEYS.CLASSES, INITIAL_CLASSES);

export const saveClass = (classData) => {
  const classes = getClasses();
  let updated;
  if (classData.id && classes.some(c => c.id === classData.id)) {
    updated = classes.map(c => c.id === classData.id ? { ...c, ...classData } : c);
  } else {
    const newId = `C${classData.className.replace(/\s+/g, '')}${classData.section}`;
    updated = [{ ...classData, id: newId }, ...classes];
  }
  setItem(KEYS.CLASSES, updated);
  return updated;
};

// ---- FEE STRUCTURES & CALCULATION ENGINE ----
export const getFeeStructures = () => getItem(KEYS.FEE_STRUCTURES, INITIAL_FEE_STRUCTURES);

export const saveFeeStructure = (structureData) => {
  const structures = getFeeStructures();
  let updated;
  if (structureData.id && structures.some(s => s.id === structureData.id)) {
    updated = structures.map(s => s.id === structureData.id ? { ...s, ...structureData } : s);
  } else {
    const newId = `FS-${structureData.academicYear}-${structureData.class}`;
    updated = [{ ...structureData, id: newId }, ...structures];
  }
  setItem(KEYS.FEE_STRUCTURES, updated);
  return updated;
};

export const getStudentFees = () => getItem(KEYS.STUDENT_FEES, generateInitialStudentFees());

export const getStudentFeeById = (studentId) => {
  const allFees = getStudentFees();
  return allFees.find(f => f.studentId === studentId);
};

export const updateStudentFeeProfile = (studentId, discountVal, lateFeeVal) => {
  const allFees = getStudentFees();
  const updated = allFees.map(f => {
    if (f.studentId === studentId) {
      const discount = Number(discountVal) || 0;
      const lateFee = Number(lateFeeVal) || 0;
      const netFee = f.totalFee - discount + lateFee;
      const outstanding = Math.max(0, netFee - f.paidAmount);
      let status = "Pending";
      if (outstanding === 0) status = "Paid";
      else if (f.paidAmount > 0) status = "Partially Paid";
      else if (lateFee > 0) status = "Overdue";

      return {
        ...f,
        discount,
        lateFee,
        netFee,
        outstanding,
        status
      };
    }
    return f;
  });
  setItem(KEYS.STUDENT_FEES, updated);
  return updated;
};

// ---- SIMULATED FEE PAYMENT ENGINE ----
export const getPayments = () => getItem(KEYS.PAYMENTS, INITIAL_PAYMENTS);

export const processPayment = ({ studentId, feeType, amount, paymentMethod }) => {
  const payments = getPayments();
  const allStudentFees = getStudentFees();
  const studentFeeRecord = allStudentFees.find(f => f.studentId === studentId);

  if (!studentFeeRecord) throw new Error("Student fee profile not found");

  const payAmount = Number(amount);
  if (isNaN(payAmount) || payAmount <= 0) {
    throw new Error("Invalid payment amount");
  }

  // Generate Receipt Number: GVPS-REC-2026-XXXXX
  const receiptCount = payments.length + 46;
  const receiptNo = `GVPS-REC-2026-${String(receiptCount).padStart(5, '0')}`;
  const transactionId = `TXN${Math.floor(100000000 + Math.random() * 900000000)}`;
  const dateStr = new Date().toISOString().split("T")[0];

  const newPaidAmount = studentFeeRecord.paidAmount + payAmount;
  const newOutstanding = Math.max(0, studentFeeRecord.netFee - newPaidAmount);

  let newStatus = "Pending";
  if (newOutstanding === 0) newStatus = "Paid";
  else if (newPaidAmount > 0) newStatus = "Partially Paid";

  // Create payment record
  const paymentRecord = {
    receiptNo,
    studentId,
    studentName: studentFeeRecord.studentName,
    class: `Class ${studentFeeRecord.class}`,
    feeType: feeType || "Tuition & General Fee",
    amount: payAmount,
    paymentMethod,
    date: dateStr,
    transactionId,
    remainingBalance: newOutstanding,
    status: "Success"
  };

  // Update student fee profile in localStorage
  const updatedStudentFees = allStudentFees.map(f => {
    if (f.studentId === studentId) {
      // Update fee breakdown paid balances proportionally
      let remPay = payAmount;
      const updatedBreakdown = (f.feeBreakdown || []).map(b => {
        if (remPay <= 0) return b;
        const currentPending = b.pending;
        const addPay = Math.min(remPay, currentPending);
        remPay -= addPay;
        const newPaid = b.paid + addPay;
        const newPending = b.total - newPaid;
        return {
          ...b,
          paid: newPaid,
          pending: newPending,
          status: newPending === 0 ? "Paid" : "Partially Paid"
        };
      });

      // Update installments
      let remInstPay = payAmount;
      const updatedInstallments = (f.installments || []).map(inst => {
        if (remInstPay <= 0) return inst;
        const instPending = inst.amount - inst.paid;
        if (instPending <= 0) return inst;
        const addPay = Math.min(remInstPay, instPending);
        remInstPay -= addPay;
        const newInstPaid = inst.paid + addPay;
        return {
          ...inst,
          paid: newInstPaid,
          status: newInstPaid >= inst.amount ? "Paid" : "Partially Paid"
        };
      });

      return {
        ...f,
        paidAmount: newPaidAmount,
        outstanding: newOutstanding,
        status: newStatus,
        feeBreakdown: updatedBreakdown,
        installments: updatedInstallments
      };
    }
    return f;
  });

  setItem(KEYS.STUDENT_FEES, updatedStudentFees);
  const updatedPayments = [paymentRecord, ...payments];
  setItem(KEYS.PAYMENTS, updatedPayments);

  return paymentRecord;
};

// ---- ADMISSIONS ----
export const getAdmissions = () => getItem(KEYS.ADMISSIONS, INITIAL_ADMISSIONS);

export const submitAdmissionForm = (formData) => {
  const admissions = getAdmissions();
  const appCount = admissions.length + 126;
  const appNo = `GVPS-2026-${String(appCount).padStart(5, '0')}`;
  const submittedDate = new Date().toISOString().split("T")[0];

  const newAdmission = {
    ...formData,
    appNo,
    submittedDate,
    status: "Under Review"
  };

  const updated = [newAdmission, ...admissions];
  setItem(KEYS.ADMISSIONS, updated);
  return newAdmission;
};

// ---- NOTICES ----
export const getNotices = () => getItem(KEYS.NOTICES, INITIAL_NOTICES);

export const addNotice = (noticeData) => {
  const notices = getNotices();
  const count = notices.length + 1;
  const newNotice = {
    ...noticeData,
    id: `N${String(count).padStart(3, '0')}`,
    date: new Date().toISOString().split("T")[0]
  };
  const updated = [newNotice, ...notices];
  setItem(KEYS.NOTICES, updated);
  return updated;
};

export const deleteNotice = (noticeId) => {
  const notices = getNotices().filter(n => n.id !== noticeId);
  setItem(KEYS.NOTICES, notices);
  return notices;
};

// ---- EVENTS & NEWS & GALLERY ----
export const getEvents = () => getItem(KEYS.EVENTS, INITIAL_EVENTS);
export const getNews = () => getItem(KEYS.NEWS, INITIAL_NEWS);
export const getGallery = () => getItem(KEYS.GALLERY, INITIAL_GALLERY);

// ---- ATTENDANCE ----
export const getAttendance = () => getItem(KEYS.ATTENDANCE, INITIAL_ATTENDANCE);

export const saveAttendanceRecord = (dateStr, classId, records) => {
  const attendance = getAttendance();
  const dateObj = attendance[dateStr] || {};
  dateObj[classId] = records;
  const updated = { ...attendance, [dateStr]: dateObj };
  setItem(KEYS.ATTENDANCE, updated);
  return updated;
};

// ---- MARKS & RESULTS ----
export const getMarks = () => getItem(KEYS.MARKS, INITIAL_MARKS);

export const saveStudentMark = (markData) => {
  const marks = getMarks();
  const maxM = Number(markData.maxMarks) || 100;
  const obtM = Number(markData.obtainedMarks) || 0;
  const pct = Math.round((obtM / maxM) * 100);

  let grade = "F";
  if (pct >= 91) grade = "A1";
  else if (pct >= 81) grade = "A2";
  else if (pct >= 71) grade = "B1";
  else if (pct >= 61) grade = "B2";
  else if (pct >= 51) grade = "C1";
  else if (pct >= 40) grade = "C2";

  const newMarkRecord = {
    ...markData,
    maxMarks: maxM,
    obtainedMarks: obtM,
    percentage: pct,
    grade
  };

  const existingIdx = marks.findIndex(
    m => m.studentId === markData.studentId && m.exam === markData.exam && m.subject === markData.subject
  );

  let updated;
  if (existingIdx >= 0) {
    updated = [...marks];
    updated[existingIdx] = newMarkRecord;
  } else {
    updated = [newMarkRecord, ...marks];
  }

  setItem(KEYS.MARKS, updated);
  return updated;
};

// ---- CONTACT MESSAGES ----
export const getContactMessages = () => getItem(KEYS.CONTACT_MESSAGES, []);

export const saveContactMessage = (msgData) => {
  const messages = getContactMessages();
  const newMsg = {
    ...msgData,
    id: `MSG-${Date.now()}`,
    date: new Date().toISOString().split("T")[0]
  };
  const updated = [newMsg, ...messages];
  setItem(KEYS.CONTACT_MESSAGES, updated);
  return newMsg;
};

// ---- AUTHENTICATION ----
export const getAuthUser = () => {
  try {
    const user = localStorage.getItem(KEYS.AUTH_USER);
    return user ? JSON.parse(user) : null;
  } catch (e) {
    return null;
  }
};

export const setAuthUser = (user) => {
  setItem(KEYS.AUTH_USER, user);
};

export const clearAuthUser = () => {
  localStorage.removeItem(KEYS.AUTH_USER);
};

export const authenticateUser = (username, password, role) => {
  const found = DEMO_USERS.find(
    u => u.username.toLowerCase() === username.trim().toLowerCase() &&
         u.password === password &&
         u.role.toLowerCase() === role.toLowerCase()
  );

  if (found) {
    setAuthUser(found);
    return { success: true, user: found };
  }
  return { success: false, message: "Invalid username, password, or role selection." };
};
