package br.edu.pontodamesa.repository;
import br.edu.pontodamesa.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> { }
