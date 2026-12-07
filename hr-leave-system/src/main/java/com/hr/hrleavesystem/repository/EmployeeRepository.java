package com.hr.hrleavesystem.repository;
import com.hr.hrleavesystem.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    boolean existsByDepartmentDepartmentId(Long departmentId);
}