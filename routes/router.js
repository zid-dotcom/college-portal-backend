const express=require('express')
const studentcontroller=require('../controllers/studentController')
const teachercontroller=require('../controllers/teacherController')

const router=express.Router()

// student router
router.post('/addst',studentcontroller.createStudent)
router.get('/get',studentcontroller.getStudents )
router.get('/get/:id',studentcontroller.getStudent)
router.put('/edit/:id',studentcontroller.updateStudent)
router.delete('/delete/:id',studentcontroller.deleteStudent)




// teacher router
router.post('/addt',teachercontroller.createTeacher)
router.get('/gett',teachercontroller.getTeachers)
router.get('/gett/:id',teachercontroller.getTeacher)
router.put('/editt/:id',teachercontroller.updateTeacher)
router.delete('/deletet/:id',teachercontroller.deleteTeacher)





module.exports=router