package org.example;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class RegistroDAO {
 public void cadastrar (Registro registro) throws SQLException{
     String sql = "INSERT INTO registros(time_stamp,temperatura,umidade,pressao,altitude,luminosidade,velocidade_vento,direcao_vento,intensidade_wifi,id_dispositivo_fk) VALUES (?,?,?,?,?,?,?,?,?,?)";
     try(Connection conexao = Link.conectar();
         PreparedStatement comando = conexao.prepareStatement(sql)){
         comando.setString(1, registro.getTimestamp());
         comando.setDouble(2, registro.getTemperatura());
         comando.setDouble(3, registro.getUmidade());
         comando.setDouble(4, registro.getPressao());
         comando.setDouble(5, registro.getAltitude());
         comando.setDouble(6, registro.getLuminosidade());
         comando.setDouble(7, registro.getVelocidade_vento());
         comando.setDouble(8, registro.getDirecao_vento());
         comando.setDouble(9, registro.getIntensidade_wifi());
         comando.setInt(10,   registro.getId_dispositivo_fk());
         comando.executeUpdate();
     }
 }
}
