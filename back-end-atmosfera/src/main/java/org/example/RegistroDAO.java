package org.example;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class RegistroDAO {
    public void cadastrar(Registro registro) throws SQLException {
        String sql = "INSERT INTO registros(time_stamp, data_hora, temperatura,umidade,pressao,altitude,luminosidade,velocidade_vento,direcao_vento,intensidade_wifi,id_dispositivo_fk) VALUES (?,?,?,?,?,?,?,?,?,?,?)";
        try (Connection conexao = Link.conectar();
             PreparedStatement comando = conexao.prepareStatement(sql)) {
            comando.setString(1, registro.timestamp());
            comando.setString(2, registro.dataHora());
            comando.setDouble(3, registro.temperatura());
            comando.setDouble(4, registro.umidade());
            comando.setDouble(5, registro.pressao());
            comando.setDouble(6, registro.altitude());
            comando.setDouble(7, registro.luminosidade());
            comando.setDouble(8, registro.velocidade_vento());
            comando.setDouble(9, registro.direcao_vento());
            comando.setDouble(10, registro.intensidade_wifi());
            comando.setInt(11, registro.id_dispositivo_fk());
            comando.executeUpdate();
        }
    }

    public List<Registro> listar() throws SQLException{
        String sql = "SELECT * FROM registros;";
        List<Registro> registros = new ArrayList<>();
        try(Connection connection = Link.conectar();
        PreparedStatement pstmt = connection.prepareStatement(sql);
            ResultSet resultSet = pstmt.executeQuery()){
            while (resultSet.next()){
                Registro registro = new Registro(
                        resultSet.getLong("id_registro"),
                        resultSet.getString("time_stamp"),
                        resultSet.getString("data_hora"),
                        resultSet.getDouble("temperatura"),
                        resultSet.getDouble("umidade"),
                        resultSet.getDouble("pressao"),
                        resultSet.getDouble("altitude"),
                        resultSet.getDouble("luminosidade"),
                        resultSet.getDouble("velocidade_vento"),
                        resultSet.getDouble("direcao_vento"),
                        resultSet.getDouble("intensidade_wifi"),
                        resultSet.getInt("id_dispositivo_fk")
                );
                registros.add(registro);
            }
        }
        return registros;
    }
}
