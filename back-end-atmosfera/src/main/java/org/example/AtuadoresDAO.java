package org.example;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class AtuadoresDAO {
    public void cadastrar(Atuadores atuador) throws SQLException{
        String sql = "INSERT INTO atuadores(nome_atuador, status_atual, ultimo_comando,id_dispositivo_fk) VALUES (?,?,?,?)";
        try(Connection connection = Link.conectar();
            PreparedStatement pstmt = connection.prepareStatement(sql)){
            pstmt.setString(1,atuador.nomeAtuador());
            pstmt.setBoolean(2,atuador.statusAtual());
            pstmt.setString(3,atuador.ultimoComando());
            pstmt.setInt(4,atuador.idDispositivoFk());
            pstmt.executeUpdate();
        }
    }
}
