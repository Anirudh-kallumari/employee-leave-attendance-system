package com.hr.hrleavesystem.repository;
import com.hr.hrleavesystem.entity.LeaveRequest;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    boolean existsByEmployeeEmployeeId(Long employeeId);
    @Query("SELECT COUNT(l) > 0 FROM LeaveRequest l WHERE l.employee.employeeId = :empId AND l.status IN ('PENDING','APPROVED') AND l.fromDate <= :toDate AND l.toDate >= :fromDate")
    boolean existsOverlap(@Param("empId") Long empId, @Param("fromDate") LocalDate fromDate, @Param("toDate") LocalDate toDate);
}