package org.example;

public record Registro(
        long id_registro,
        String timestamp,
        String dataHora,
        double temperatura,
        double umidade,
        double pressao,
        double altitude,
        double luminosidade,
        double velocidade_vento,
        double direcao_vento,
        double intensidade_wifi,
        int id_dispositivo_fk
) {
    public Registro(String timestamp, String dataHora, double temperatura, double umidade, double pressao, double altitude, double luminosidade, double velocidade_vento, double direcao_vento, double intensidade_wifi, int id_dispositivo_fk) {
        this(0, timestamp, dataHora, temperatura, umidade, pressao, altitude, luminosidade, velocidade_vento, direcao_vento, intensidade_wifi, id_dispositivo_fk);
    }
}


