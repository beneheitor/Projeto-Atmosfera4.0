package org.example;


import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Link {
    private static final String URL = "jdbc:mysql://localhost:3306/atmosfera4_0";
    private static final String USER = "root";
    private static final String PASSWORD = "senaisp";

    public static Connection conectar() throws SQLException{
        return DriverManager.getConnection(URL,USER,PASSWORD);
    }

    public static void testarConexao() throws SQLException{
        try (Connection ignored = Link.conectar()){
            System.out.println("Banco de dados conectado!");
        }
    }
}
