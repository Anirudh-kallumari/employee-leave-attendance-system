package com.hr.hrleavesystem.repository;
import com.hr.hrleavesystem.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    boolean existsByEmployeeEmployeeId(Long employeeId);
    boolean existsByEmployeeEmployeeIdAndAttendanceDate(Long employeeId, LocalDate date);
}