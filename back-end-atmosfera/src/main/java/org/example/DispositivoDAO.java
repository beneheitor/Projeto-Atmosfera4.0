package org.example;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class DispositivoDAO {
    public void cadastrar(Dispositivo dispositivo) throws SQLException {
        String sql = "INSERT INTO dispositivos(nome_dispositivo,localizacao,tipo_dispositivo,gateway_pai_fk)" +
                "VALUES(?,?,?,?);";
        try(Connection connection = Link.conectar();
            PreparedStatement pstmt = connection.prepareStatement(sql)){
            pstmt.setString(1, dispositivo.getNomeDispositivo());
            pstmt.setString(2, dispositivo.getLocalizacao());
            pstmt.setString(3, dispositivo.getTipoDipositivo());
            pstmt.setInt(4,dispositivo.getGatewayPai());
            pstmt.executeUpdate();
        }
    }
}
