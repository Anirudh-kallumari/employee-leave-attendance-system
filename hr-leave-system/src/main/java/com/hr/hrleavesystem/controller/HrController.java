package com.hr.hrleavesystem.controller;

import com.hr.hrleavesystem.entity.*;
import com.hr.hrleavesystem.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class HrController {

    @Autowired private DepartmentRepository deptRepo;
    @Autowired private EmployeeRepository empRepo;
    @Autowired private LeaveTypeRepository typeRepo;
    @Autowired private LeaveRequestRepository leaveRepo;
    @Autowired private AttendanceRepository attRepo;

    // 1. DEPARTMENTS
    @GetMapping("/departments") public List<Department> getDepts() { return deptRepo.findAll(); }
    @GetMapping("/departments/{id}") public Department getDept(@PathVariable Long id) { return deptRepo.findById(id).orElseThrow(); }
    @PostMapping("/departments") public Department addDept(@RequestBody Department d) { return deptRepo.save(d); }
    @PutMapping("/departments/{id}") public Department updDept(@PathVariable Long id, @RequestBody Department d) { d.setDepartmentId(id); return deptRepo.save(d); }
    @DeleteMapping("/departments/{id}") public void delDept(@PathVariable Long id) {
        if (empRepo.existsByDepartmentDepartmentId(id)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Department has employees");
        deptRepo.deleteById(id);
    }

    // 2. EMPLOYEES
    @GetMapping("/employees") public List<Employee> getEmps() { return empRepo.findAll(); }
    @GetMapping("/employees/{id}") public Employee getEmp(@PathVariable Long id) { return empRepo.findById(id).orElseThrow(); }
    @PostMapping("/employees") public Employee addEmp(@RequestBody Employee e) { return empRepo.save(e); }
    @PutMapping("/employees/{id}") public Employee updEmp(@PathVariable Long id, @RequestBody Employee e) { e.setEmployeeId(id); return empRepo.save(e); }
    @DeleteMapping("/employees/{id}") public Employee delEmp(@PathVariable Long id) {
        Employee e = empRepo.findById(id).orElseThrow();
        if (leaveRepo.existsByEmployeeEmployeeId(id) || attRepo.existsByEmployeeEmployeeId(id)) {
            e.setStatus("INACTIVE");
            return empRepo.save(e);
        }
        empRepo.deleteById(id);
        return e;
    }

    // 3. LEAVE TYPES
    @GetMapping("/leave-types") public List<LeaveType> getTypes() { return typeRepo.findAll(); }
    @GetMapping("/leave-types/{id}") public LeaveType getType(@PathVariable Long id) { return typeRepo.findById(id).orElseThrow(); }
    @PostMapping("/leave-types") public LeaveType addType(@RequestBody LeaveType lt) { return typeRepo.save(lt); }
    @PutMapping("/leave-types/{id}") public LeaveType updType(@PathVariable Long id, @RequestBody LeaveType lt) { lt.setLeaveTypeId(id); return typeRepo.save(lt); }
    @DeleteMapping("/leave-types/{id}") public void delType(@PathVariable Long id) { typeRepo.deleteById(id); }

    // 4. LEAVE REQUESTS
    @GetMapping("/leave-requests") public List<LeaveRequest> getLeaves() { return leaveRepo.findAll(); }
    @GetMapping("/leave-requests/{id}") public LeaveRequest getLeave(@PathVariable Long id) { return leaveRepo.findById(id).orElseThrow(); }
    @PostMapping("/leave-requests") public LeaveRequest addLeave(@RequestBody LeaveRequest lr) {
        if (lr.getToDate().isBefore(lr.getFromDate()))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "To date cannot be before From date");
        if (leaveRepo.existsOverlap(lr.getEmployee().getEmployeeId(), lr.getFromDate(), lr.getToDate()))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Overlapping leave dates");
        lr.setTotalDays(BigDecimal.valueOf(ChronoUnit.DAYS.between(lr.getFromDate(), lr.getToDate()) + 1));
        if (lr.getStatus() == null) lr.setStatus("PENDING");
        return leaveRepo.save(lr);
    }
    @PutMapping("/leave-requests/{id}") public LeaveRequest updLeave(@PathVariable Long id, @RequestBody LeaveRequest lr) {
        LeaveRequest ex = leaveRepo.findById(id).orElseThrow();
        ex.setStatus(lr.getStatus());
        ex.setReviewedBy(lr.getReviewedBy());
        ex.setReviewRemarks(lr.getReviewRemarks());
        return leaveRepo.save(ex);
    }
    @DeleteMapping("/leave-requests/{id}") public void delLeave(@PathVariable Long id) {
        LeaveRequest ex = leaveRepo.findById(id).orElseThrow();
        ex.setStatus("CANCELLED");
        leaveRepo.save(ex);
    }

    // 5. ATTENDANCE
    @GetMapping("/attendance") public List<Attendance> getAtt() { return attRepo.findAll(); }
    @GetMapping("/attendance/{id}") public Attendance getAttOne(@PathVariable Long id) { return attRepo.findById(id).orElseThrow(); }
    @PostMapping("/attendance") public Attendance addAtt(@RequestBody Attendance a) {
        if (attRepo.existsByEmployeeEmployeeIdAndAttendanceDate(a.getEmployee().getEmployeeId(), a.getAttendanceDate()))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Duplicate attendance for employee and date");
        return attRepo.save(a);
    }
    @PutMapping("/attendance/{id}") public Attendance updAtt(@PathVariable Long id, @RequestBody Attendance a) { a.setAttendanceId(id); return attRepo.save(a); }
    @DeleteMapping("/attendance/{id}") public void delAtt(@PathVariable Long id) { attRepo.deleteById(id); }
}