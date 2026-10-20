package org.example;

import java.sql.SQLException;

public class TesteDAO {
    public static void main(String[] args) throws SQLException {
        DispositivoDAO dao = new DispositivoDAO();
        AtuadoresDAO dao2 = new AtuadoresDAO();
        RegistroDAO dao3 = new RegistroDAO();

        dao.cadastrar(new Dispositivo("Garrafa", "Pizzaria","EndPoint", 1));
        dao2.cadastrar(new Atuadores("LED 8",true, "2026-10-19 10:00:28", 1));
        dao3.cadastrar(new Registro("1792403218","2026-10-19 10:00:28",55.5,20.8,11.2,10.1,20.3,8.8,1.5,7.8,1));
    }
}
