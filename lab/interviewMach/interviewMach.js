/*En MACH constantemente modificamos el orden de nuestro alfabeto. Nos interesa saber si algunas listas de palabras está ordenadas cumpliendo el orden del alfabeto de MACH.
    Te pedimos escribir una función que dado un alfabeto y una lista de palabras, responda si la lista de palabras está ordenada según el orden lexicográfico del alfabeto.
    Por ejemplo:
    alphabet = 'machokrdtbquzwnejipglyfxvs'
words = ['mac', 'mach', 'rocks' ] -> True

alphabet = 'machroksdtbquzwnejipglyfxv'
words = ['macho', 'macha', 'aws'] -> False*/

export const interviewMach = (alphabet, words) => {

    let order = {}
    for (let i = 0; i < alphabet.length; i += 1) {
        order[alphabet[i]] = i
    }

    for (let i = 0; i < words.length - 1; i += 1) {
        const current = words[i]
        const next = words[i + 1]
        const minWord = Math.min(current.length, next.length)

        for (let j = 0; j < minWord; j += 1) {
            const currentLetter = current[j]
            const nextLetter = next[j]

            // ** Check differences between letters
            if (currentLetter !== nextLetter) {
                if (order[currentLetter] >= order[nextLetter]) return false
                else break
            }
        }

        // Si la primera palabra es más larga y empieza igual → no está ordenado
        if (current.startsWith(next) && current.length > next.length) return false
    }

    return true
}

const alphabet = 'machokrdtbquzwnejipglyfxvs'
const words = ['mac', 'rocks', 'mach']
console.log(interviewMach(alphabet, words))