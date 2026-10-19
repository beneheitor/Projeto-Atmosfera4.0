package org.example;

import java.sql.SQLException;

public class TesteDAO {
    public static void main(String[] args) throws SQLException {
        DispositivoDAO dao = new DispositivoDAO();
        AtuadoresDAO dao2 = new AtuadoresDAO();

        dao.cadastrar(new Dispositivo("Garrafa", "Pizzaria","EndPoint", 1));
        dao2.cadastrar(new Atuadores("LED 8",true, "2026-10-19 10:00:28", 1));
    }
}
