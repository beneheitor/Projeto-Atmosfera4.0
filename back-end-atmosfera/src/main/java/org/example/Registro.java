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

    public String toJson(){
        return "\n{\"id\":" + id_registro
                +",\"timestamp\":\"" + escapar(timestamp)
                +",\"dataHora\":\"" + escapar(dataHora)
                +",\"temperatura\":\"" + temperatura
                +",\"umidade\":\"" + umidade
                +",\"pressao\":\"" + pressao
                +",\"altitude\":\"" + altitude
                +",\"luminosidade\":\"" + luminosidade
                +",\"velocidade_vento\":\"" + velocidade_vento
                +",\"direcao_vento\":\"" + direcao_vento
                +",\"intesidade_wifi\":\"" + intensidade_wifi
                +"\",\"id_dispositivo_fk\":\"" + id_dispositivo_fk + "\"}\n";
    }

    private String escapar(String texto){
        return texto.replace("\\","\\\\") // \\ : representa \
                // e \\\\ : representa \\
                // \" : representa "
                .replace("\"", "\\\"")
                // \r : ir para ínício da linha
                .replace("\r","")
                // \n : quebra de linha
                .replace("\n", "\\n");
    }
}


