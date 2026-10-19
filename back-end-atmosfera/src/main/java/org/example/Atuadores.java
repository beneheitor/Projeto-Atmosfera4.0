package org.example;

public record Atuadores(
        int idAtuador,
        String nomeAtuador,
        boolean statusAtual,
        String ultimoComando,
        int idDispositivoFk
) {
    public Atuadores(String nomeAtuador, boolean statusAtual, String ultimoComando, int idDispositivoFk) {
        this(0, nomeAtuador, statusAtual, ultimoComando, idDispositivoFk);
    }
}
