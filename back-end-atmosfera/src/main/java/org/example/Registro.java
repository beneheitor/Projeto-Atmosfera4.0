package org.example;

public record Registro
        (long id_registro,
    int id_dispositivo_fk,
    String timestamp,
    double temperatura,
    double umidade,
    double pressao,
    double altitude,
    double luminosidade,
    double velocidade_vento,
    double direcao_vento,
    double intensidade_wifi
    ){
    public Registro(int id_dispositivo_fk, String timestamp, double temperatura, double umidade, double pressao, double altitude, double luminosidade, double velocidade_vento, double direcao_vento, double intensidade_wifi) {
        this(0, id_dispositivo_fk, timestamp, temperatura, umidade, pressao, altitude, luminosidade, velocidade_vento, direcao_vento, intensidade_wifi);
    }
}


