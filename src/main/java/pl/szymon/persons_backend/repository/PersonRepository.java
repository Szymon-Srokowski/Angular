package pl.szymon.persons_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.szymon.persons_backend.model.Person;

public interface PersonRepository extends JpaRepository<Person, Long> {
}
