import { describe, it, expect } from 'vitest';
import { Soma, Mutiplicar } from './soma';

describe('soma', () => {
    it('deve somar 1 número ao infromdo', () => {
        const valeu = Soma(1)
        expect(valeu).toBe(2)
    })

    it('deve mutiplicar por 2', () => {
        const valeu = Mutiplicar(2, 2)
        expect(valeu).toBe(4)
    })

    it('deve mutiplicar por 3', () => {
        const valeu = Mutiplicar(2, 3)
        expect(valeu).toBe(6)
    })

    it('deve informar um erro, com multiplicador diferente de 2 ou 3', () => {
        const valeu = Mutiplicar (2, 4)
        expect(valeu).toBe("Multiplicador não aceita")
    })
})