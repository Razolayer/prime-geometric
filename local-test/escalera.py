import numpy as np
import matplotlib.pyplot as plt


def escalera(n):
    return 0.5 * n - 0.25


def base4(n):
    return np.base_repr(n, base=4)


def descomponer(n):
    q, r = divmod(n, 64)
    a, r = divmod(r, 16)
    b, c = divmod(r, 4)
    return q, a, b, c


def reconstruir(q, a, b, c):
    return 64 * q + 16 * a + 4 * b + c


def escalera_ramas(q, a, b, c):
    return 32 * q + 8 * a + 2 * b + 0.5 * c - 0.25


if __name__ == "__main__":
    for n in range(64):
        print(f"N={n:2d} | Q={base4(n):0>3} | S={escalera(n):6.2f}")

    print()
    for n in [7, 11, 63, 64, 121, 127, 907]:
        q, a, b, c = descomponer(n)
        print(
            f"N={n:4d} | "
            f"Ciclo={q:2d} | "
            f"Rama={a}{b}{c} | "
            f"S={escalera_ramas(q, a, b, c):7.2f}"
        )

    N = np.arange(64)
    Q = np.array([int(base4(int(n))) for n in N])

    plt.figure(figsize=(12, 5))
    plt.plot(N, Q, ".-", markersize=5)

    for n in range(0, 64, 4):
        plt.axvline(n, alpha=0.15)

    plt.xlabel("N")
    plt.ylabel("Representación cuaternaria")
    plt.title("Ciclo cuaternario: 0 a 63")
    plt.grid(alpha=0.2)

    fig, ax = plt.subplots(figsize=(12, 5))
    for q in range(4):
        N = np.arange(64 * q, 64 * (q + 1))
        X = N - 64 * q
        Y = escalera(N) - 32 * q
        ax.plot(X, Y, ".-", label=f"Ciclo {q}", alpha=0.6)

    ax.set_xlabel("Posición dentro del ciclo")
    ax.set_ylabel("Altura reducida")
    ax.set_title("Superposición de ciclos madre")
    ax.legend()
    ax.grid(alpha=0.2)

    fig, axes = plt.subplots(1, 3, figsize=(15, 5))
    for ax, size in zip(axes, [4, 16, 64]):
        N = np.arange(size)
        S = escalera(N)
        X = N / (size - 1)
        Y = (S - S.min()) / (S.max() - S.min())

        ax.plot(X, Y, ".-", markersize=5)
        for i in range(5):
            ax.axvline(i / 4, alpha=0.25)
            ax.axhline(i / 4, alpha=0.25)

        ax.set_title(f"Ventana de {size} estados")
        ax.set_xlim(0, 1)
        ax.set_ylim(0, 1)
        ax.set_aspect("equal")

    plt.tight_layout()
    plt.show()
