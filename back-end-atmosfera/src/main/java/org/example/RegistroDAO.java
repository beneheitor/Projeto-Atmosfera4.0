package org.example;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class RegistroDAO {
    public void cadastrar (Registro registro) throws SQLException {
        String sql = "INSERT INTO registros(time_stamp,temperatura,umidade,pressao,altitude,luminosidade,velocidade_vento,direcao_vento,intensidade_wifi,id_dispositivo_fk) VALUES (?,?,?,?,?,?,?,?,?,?)";
        try(Connection conexao = Link.conectar();
            PreparedStatement comando = conexao.prepareStatement(sql)){
            comando.setString(1, registro.timestamp());
            comando.setDouble(2, registro.temperatura());
            comando.setDouble(3, registro.umidade());
            comando.setDouble(4, registro.pressao());
            comando.setDouble(5, registro.altitude());
            comando.setDouble(6, registro.luminosidade());
            comando.setDouble(7, registro.velocidade_vento());
            comando.setDouble(8, registro.direcao_vento());
            comando.setDouble(9, registro.intensidade_wifi());
            comando.setInt(10,   registro.id_dispositivo_fk());
            comando.executeQuery();
        }
    }
}
