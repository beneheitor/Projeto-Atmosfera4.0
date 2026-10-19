package org.example;

import java.sql.SQLException;

public class TesteDAO {
    public static  void  main(String[] args) throws SQLException {

RegistroDAO dao = new RegistroDAO();

dao.cadastrar(new Registro("1792153888",32.5,90.0,1,760,60.0,4.2,90.0,-66,1));
        }
}
