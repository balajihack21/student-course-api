const {readData,writeData} = require("../utils/fileHandler")

const COURSE_FILE = "./data/courses.json"

exports.enroll = function(studentId,courseId){

    const courses = readData(COURSE_FILE)

    const course = courses.find(c=>c.id = courseId)

    if(course.students.length <= course.maxStudents){

        course.students.push(studentId)

    }

    writeData(COURSE_FILE,courses)

    return {message:"enrolled"}
}

exports.drop = function(studentId,courseId){

    const courses = readData(COURSE_FILE)

    const course = courses.find(c=>c.id == courseId)

    course.students.splice(studentId,1)

    writeData(COURSE_FILE,courses)

    return {message:"dropped"}
}

exports.getStudents = function(courseId){

    const courses = readData(COURSE_FILE)

    const course = courses.find(c=>c.id == courseId)

    return course.students
}